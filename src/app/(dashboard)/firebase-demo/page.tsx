'use client';

import { useState, useEffect } from 'react';
import { database } from '@/lib/firebase';
import { ref, set, update, push, get, onValue, off } from 'firebase/database';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Code, Database, Server, Signal } from 'lucide-react';

const DEMO_PATH = 'demo/test';

export default function FirebaseDemoPage() {
  const { toast } = useToast();
  const [dbData, setDbData] = useState<any>(null);
  const [liveData, setLiveData] = useState<any>(null);
  const [pushKey, setPushKey] = useState<string | null>(null);

  useEffect(() => {
    const dbRef = ref(database, DEMO_PATH);
    
    // onValue() listener for real-time updates
    const unsubscribe = onValue(dbRef, (snapshot) => {
      const data = snapshot.val();
      setLiveData(data);
    });

    // Cleanup listener on component unmount
    return () => {
      off(dbRef, 'value', unsubscribe);
    };
  }, []);

  const handleOperation = async (operation: () => Promise<any>, successMessage: string) => {
    try {
      await operation();
      toast({
        title: 'Success',
        description: successMessage,
      });
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error.message,
      });
      console.error(error);
    }
  };

  const handleSet = () => {
    const dbRef = ref(database, DEMO_PATH);
    handleOperation(
      () => set(dbRef, { timestamp: new Date().toISOString(), value: 'This is a SET operation.' }),
      'Data was successfully written with set().'
    );
  };

  const handleUpdate = () => {
    const dbRef = ref(database, DEMO_PATH);
    handleOperation(
      () => update(dbRef, { status: 'updated', lastUpdated: new Date().toISOString() }),
      'Data was successfully updated with update().'
    );
  };

  const handlePush = () => {
    const listRef = ref(database, `${DEMO_PATH}/log`);
    const newEntryRef = push(listRef);
    setPushKey(newEntryRef.key);
    handleOperation(
      () => set(newEntryRef, { event: 'New item pushed', timestamp: new Date().toISOString() }),
      `Data was pushed to a list with push(). New key: ${newEntryRef.key}`
    );
  };
  
  const handleGet = async () => {
    const dbRef = ref(database, DEMO_PATH);
    await handleOperation(
      async () => {
        const snapshot = await get(dbRef);
        if (snapshot.exists()) {
          setDbData(snapshot.val());
        } else {
          setDbData({ message: 'No data available at this path.' });
        }
      },
      'Data was fetched successfully with get().'
    );
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Firebase Realtime Database Demo</h1>
        <p className="text-muted-foreground">
          Examples of basic write and read operations using the Firebase SDK.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Write Operations</CardTitle>
            <CardDescription>
              Use `set`, `update`, and `push` to write data to the path: <code className="font-mono bg-muted p-1 rounded-md">{DEMO_PATH}</code>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button onClick={handleSet} className="w-full">
              <Code className="mr-2"/>
              set() - Overwrite all data at path
            </Button>
            <Button onClick={handleUpdate} variant="outline" className="w-full">
              <Code className="mr-2"/>
              update() - Modify specific keys
            </Button>
             <Card>
                <CardHeader className="p-4">
                    <CardTitle className="text-lg">Push to a list</CardTitle>
                    <CardDescription className="text-sm">
                        Use `push()` to create a unique key for each new child.
                    </CardDescription>
                </CardHeader>
                <CardContent className="p-4 pt-0 space-y-2">
                    <Button onClick={handlePush} variant="secondary" className="w-full">
                        <Code className="mr-2"/>
                        push()
                    </Button>
                    {pushKey && <p className="text-xs text-center text-muted-foreground">Last pushed key: {pushKey}</p>}
                </CardContent>
            </Card>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Read Operations</CardTitle>
            <CardDescription>
              Use `get` for a one-time read and `onValue` for a realtime listener.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <Card>
                <CardHeader className="p-4">
                    <CardTitle className="text-lg flex items-center gap-2"><Server className="h-5 w-5"/> One-Time Read with get()</CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-0 space-y-2">
                     <Button onClick={handleGet} className="w-full">
                        <Database className="mr-2"/>
                        Fetch Data with get()
                    </Button>
                    <p className="text-sm font-medium">Fetched Data:</p>
                    <pre className="text-xs bg-muted p-2 rounded-md h-32 overflow-auto">
                        {dbData ? JSON.stringify(dbData, null, 2) : 'Click the button to fetch data.'}
                    </pre>
                </CardContent>
             </Card>
             <Card>
                <CardHeader className="p-4">
                    <CardTitle className="text-lg flex items-center gap-2"><Signal className="h-5 w-5"/> Realtime Listener with onValue()</CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-0 space-y-2">
                    <p className="text-sm font-medium">Live Data:</p>
                    <pre className="text-xs bg-muted p-2 rounded-md h-32 overflow-auto">
                        {liveData ? JSON.stringify(liveData, null, 2) : 'Listening for data...'}
                    </pre>
                </CardContent>
             </Card>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
