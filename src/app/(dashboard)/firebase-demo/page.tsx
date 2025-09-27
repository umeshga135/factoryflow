
'use client';

import { useState, useEffect } from 'react';
import { database, firestore, app } from '@/lib/firebase';
import { ref, set, update, push, get, onValue, off } from 'firebase/database';
import { doc, setDoc, updateDoc, addDoc, getDoc, onSnapshot, collection, getDocs, deleteDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Code, Database, Server, Signal, Flame, Cloudy } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import { getDataConnect, connectDataConnectEmulator } from 'firebase/data-connect';
import { listActiveAccounts, createAccount } from '@dataconnect/generated';
import { connectorConfig } from '@dataconnect/generated';
import { ListActiveAccountsData } from '@dataconnect/generated';


const RTDB_DEMO_PATH = 'demo/rtdb-test';
const FIRESTORE_DOC_PATH = 'demo/firestore-test';
const FIRESTORE_COLLECTION_PATH = 'demo/firestore-collection';

const dataConnect = getDataConnect(connectorConfig, { app });
if (process.env.NODE_ENV === 'development') {
    connectDataConnectEmulator(dataConnect, 'localhost', 9399);
}

export default function FirebaseDemoPage() {
  const { toast } = useToast();
  
  // Realtime Database State
  const [rtdbData, setRtdbData] = useState<any>(null);
  const [rtdbLiveData, setRtdbLiveData] = useState<any>(null);
  const [rtdbPushKey, setRtdbPushKey] = useState<string | null>(null);

  // Firestore State
  const [firestoreDocData, setFirestoreDocData] = useState<any>(null);
  const [firestoreLiveData, setFirestoreLiveData] = useState<any>(null);
  const [firestoreDocId, setFirestoreDocId] = useState<string | null>(null);

  // Data Connect State
  const [dataConnectAccounts, setDataConnectAccounts] = useState<ListActiveAccountsData['accounts']>([]);
  const [newAccountName, setNewAccountName] = useState('');
  const [newAccountNumber, setNewAccountNumber] = useState('');


  // Realtime Database Listener
  useEffect(() => {
    const dbRef = ref(database, RTDB_DEMO_PATH);
    const unsubscribe = onValue(dbRef, (snapshot) => {
      setRtdbLiveData(snapshot.val());
    });
    return () => off(dbRef, 'value', unsubscribe);
  }, []);

  // Firestore Listener
  useEffect(() => {
    const docRef = doc(firestore, FIRESTORE_DOC_PATH);
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
        setFirestoreLiveData(docSnap.exists() ? docSnap.data() : { message: 'Document does not exist.' });
    });
    return () => unsubscribe();
  }, [])

  const handleOperation = async (operation: () => Promise<any>, successMessage: string) => {
    try {
      await operation();
      toast({ title: 'Success', description: successMessage });
    } catch (error: any) {
      toast({ variant: 'destructive', title: 'Error', description: error.message });
      console.error(error);
    }
  };

  // Realtime Database Handlers
  const handleRtdbSet = () => handleOperation(() => set(ref(database, RTDB_DEMO_PATH), { from: 'Realtime DB', timestamp: new Date().toISOString(), value: 'This is a SET operation.' }), 'Data was successfully written with set().');
  const handleRtdbUpdate = () => handleOperation(() => update(ref(database, RTDB_DEMO_PATH), { status: 'updated', lastUpdated: new Date().toISOString() }), 'Data was successfully updated with update().');
  const handleRtdbPush = async () => {
    const listRef = ref(database, `${RTDB_DEMO_PATH}/log`);
    const newEntryRef = push(listRef);
    setRtdbPushKey(newEntryRef.key);
    await handleOperation(() => set(newEntryRef, { event: 'New item pushed', timestamp: new Date().toISOString() }), `Data was pushed to a list. New key: ${newEntryRef.key}`);
  };
  const handleRtdbGet = async () => await handleOperation(async () => {
    const snapshot = await get(ref(database, RTDB_DEMO_PATH));
    setRtdbData(snapshot.exists() ? snapshot.val() : { message: 'No data available.' });
  }, 'Data was fetched successfully with get().');

  // Firestore Handlers
  const handleFirestoreSet = () => handleOperation(() => setDoc(doc(firestore, FIRESTORE_DOC_PATH), { from: 'Firestore', timestamp: new Date().toISOString(), value: 'This is a setDoc operation.' }), 'Document was successfully written with setDoc().');
  const handleFirestoreUpdate = () => handleOperation(() => updateDoc(doc(firestore, FIRESTORE_DOC_PATH), { status: 'updated with updateDoc', lastUpdated: new Date().toISOString() }), 'Document was successfully updated with updateDoc().');
  const handleFirestoreAdd = async () => {
      const collectionRef = collection(firestore, FIRESTORE_COLLECTION_PATH);
      await handleOperation(async () => {
        const newDocRef = await addDoc(collectionRef, { event: 'New document added', timestamp: new Date().toISOString() });
        setFirestoreDocId(newDocRef.id);
      }, 'Document was added to collection with addDoc().');
  };
  const handleFirestoreGet = async () => await handleOperation(async () => {
    const docSnap = await getDoc(doc(firestore, FIRESTORE_DOC_PATH));
    setFirestoreDocData(docSnap.exists() ? docSnap.data() : { message: 'No data available.' });
  }, 'Document was fetched successfully with getDoc().');

  // Data Connect Handlers
  const handleDataConnectList = async () => await handleOperation(async () => {
    const { data } = await listActiveAccounts(dataConnect);
    setDataConnectAccounts(data.accounts);
  }, 'Accounts fetched successfully from Cloud SQL.');

  const handleDataConnectCreate = async () => {
    if (!newAccountName || !newAccountNumber) {
        toast({ variant: 'destructive', title: 'Error', description: 'Account Name and Number are required.'});
        return;
    }
    await handleOperation(async () => {
        await createAccount(dataConnect, {
            accountName: newAccountName,
            accountNumber: newAccountNumber,
            accountType: 'Asset', // Defaulting for simplicity
        });
        setNewAccountName('');
        setNewAccountNumber('');
        await handleDataConnectList();
    }, 'New account created in Cloud SQL.');
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Firebase Demo</h1>
        <p className="text-muted-foreground">
          Examples of basic operations for Realtime Database, Cloud Firestore, and Cloud SQL with Data Connect.
        </p>
      </div>

      <Tabs defaultValue="rtdb">
        <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="rtdb" className="flex items-center gap-2"><Database className="h-5 w-5"/> Realtime Database</TabsTrigger>
            <TabsTrigger value="firestore" className="flex items-center gap-2"><Flame className="h-5 w-5"/> Cloud Firestore</TabsTrigger>
            <TabsTrigger value="dataconnect" className="flex items-center gap-2"><Cloudy className="h-5 w-5"/> Cloud SQL (Data Connect)</TabsTrigger>
        </TabsList>

        <TabsContent value="rtdb">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-4">
                <Card>
                    <CardHeader>
                        <CardTitle>Write Operations (RTDB)</CardTitle>
                        <CardDescription>Path: <code className="font-mono bg-muted p-1 rounded-md">{RTDB_DEMO_PATH}</code></CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Button onClick={handleRtdbSet} className="w-full"><Code className="mr-2"/>set() - Overwrite data</Button>
                        <Button onClick={handleRtdbUpdate} variant="outline" className="w-full"><Code className="mr-2"/>update() - Modify keys</Button>
                        <Card>
                            <CardContent className="p-4 space-y-2">
                                <Button onClick={handleRtdbPush} variant="secondary" className="w-full"><Code className="mr-2"/>push() - Add to a list</Button>
                                {rtdbPushKey && <p className="text-xs text-center text-muted-foreground">Last pushed key: {rtdbPushKey}</p>}
                            </CardContent>
                        </Card>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Read Operations (RTDB)</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Card>
                            <CardHeader className="p-4"><CardTitle className="text-lg flex items-center gap-2"><Server className="h-5 w-5"/> One-Time Read with get()</CardTitle></CardHeader>
                            <CardContent className="p-4 pt-0 space-y-2">
                                <Button onClick={handleRtdbGet} className="w-full"><Database className="mr-2"/>Fetch Data</Button>
                                <pre className="text-xs bg-muted p-2 rounded-md h-24 overflow-auto">{rtdbData ? JSON.stringify(rtdbData, null, 2) : 'Click to fetch.'}</pre>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="p-4"><CardTitle className="text-lg flex items-center gap-2"><Signal className="h-5 w-5"/> Realtime Listener with onValue()</CardTitle></CardHeader>
                            <CardContent className="p-4 pt-0 space-y-2">
                                <pre className="text-xs bg-muted p-2 rounded-md h-24 overflow-auto">{rtdbLiveData ? JSON.stringify(rtdbLiveData, null, 2) : 'Listening...'}</pre>
                            </CardContent>
                        </Card>
                    </CardContent>
                </Card>
            </div>
        </TabsContent>

        <TabsContent value="firestore">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-4">
                <Card>
                    <CardHeader>
                        <CardTitle>Write Operations (Firestore)</CardTitle>
                        <CardDescription>Document Path: <code className="font-mono bg-muted p-1 rounded-md">{FIRESTORE_DOC_PATH}</code></CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Button onClick={handleFirestoreSet} className="w-full"><Code className="mr-2"/>setDoc() - Overwrite document</Button>
                        <Button onClick={handleFirestoreUpdate} variant="outline" className="w-full"><Code className="mr-2"/>updateDoc() - Modify document</Button>
                        <Card>
                            <CardHeader className="p-4">
                                <CardDescription>Collection Path: <code className="font-mono bg-muted p-1 rounded-md">{FIRESTORE_COLLECTION_PATH}</code></CardDescription>
                            </CardHeader>
                            <CardContent className="p-4 pt-0 space-y-2">
                                <Button onClick={handleFirestoreAdd} variant="secondary" className="w-full"><Code className="mr-2"/>addDoc() - Add to collection</Button>
                                {firestoreDocId && <p className="text-xs text-center text-muted-foreground">Last added doc ID: {firestoreDocId}</p>}
                            </CardContent>
                        </Card>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Read Operations (Firestore)</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Card>
                            <CardHeader className="p-4"><CardTitle className="text-lg flex items-center gap-2"><Server className="h-5 w-5"/> One-Time Read with getDoc()</CardTitle></CardHeader>
                            <CardContent className="p-4 pt-0 space-y-2">
                                <Button onClick={handleFirestoreGet} className="w-full"><Flame className="mr-2"/>Fetch Document</Button>
                                <pre className="text-xs bg-muted p-2 rounded-md h-24 overflow-auto">{firestoreDocData ? JSON.stringify(firestoreDocData, null, 2) : 'Click to fetch.'}</pre>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="p-4"><CardTitle className="text-lg flex items-center gap-2"><Signal className="h-5 w-5"/> Realtime Listener with onSnapshot()</CardTitle></CardHeader>
                            <CardContent className="p-4 pt-0 space-y-2">
                                <pre className="text-xs bg-muted p-2 rounded-md h-24 overflow-auto">{firestoreLiveData ? JSON.stringify(firestoreLiveData, null, 2) : 'Listening...'}</pre>
                            </CardContent>
                        </Card>
                    </CardContent>
                </Card>
            </div>
        </TabsContent>
         <TabsContent value="dataconnect">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-4">
                <Card>
                    <CardHeader>
                        <CardTitle>Chart of Accounts</CardTitle>
                        <CardDescription>Read and write account data from Cloud SQL.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label>New Account Name</Label>
                            <Input value={newAccountName} onChange={e => setNewAccountName(e.target.value)} placeholder="e.g., Accounts Receivable" />
                        </div>
                         <div className="space-y-2">
                            <Label>New Account Number</Label>
                            <Input value={newAccountNumber} onChange={e => setNewAccountNumber(e.target.value)} placeholder="e.g., 12100" />
                        </div>
                        <Button onClick={handleDataConnectCreate} className="w-full">Create Account</Button>
                    </CardContent>
                </Card>
                <Card>
                     <CardHeader>
                        <CardTitle>Accounts from Cloud SQL</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Button onClick={handleDataConnectList} className="w-full">List Active Accounts</Button>
                        <pre className="text-xs bg-muted p-2 rounded-md h-48 overflow-auto">
                            {dataConnectAccounts.length > 0 ? JSON.stringify(dataConnectAccounts, null, 2) : 'Click to fetch accounts.'}
                        </pre>
                    </CardContent>
                </Card>
            </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
