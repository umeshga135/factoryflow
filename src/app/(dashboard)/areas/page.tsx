
'use client';

import { useState, useEffect } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Trash2, PlusSquare, Settings2, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { format } from 'date-fns';
import { firestore } from '@/lib/firebase';
import { collection, onSnapshot, query, where, Timestamp } from 'firebase/firestore';
import type { Area, AreaWorkcenter } from '@/lib/types';
import { AddAreaDialog } from '@/components/areas/add-area-dialog';
import { AddWorkcenterDialog } from '@/components/areas/add-workcenter-dialog';
import { saveArea, saveWorkcenter } from '@/app/actions/areas';
import { useToast } from '@/hooks/use-toast';

export default function AreasPage() {
  const [areas, setAreas] = useState<Area[]>([]);
  const [workcenters, setWorkcenters] = useState<AreaWorkcenter[]>([]);
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAddAreaDialogOpen, setIsAddAreaDialogOpen] = useState(false);
  const [isAddWorkcenterDialogOpen, setIsAddWorkcenterDialogOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const q = query(collection(firestore, 'areas'));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const areasData: Area[] = [];
      querySnapshot.forEach((doc) => {
        areasData.push({ id: doc.id, ...doc.data() } as Area);
      });
      setAreas(areasData);
      if (!activeTab && areasData.length > 0) {
        setActiveTab(areasData[0].id);
      }
      if (areasData.length === 0) {
        setLoading(false);
      }
    }, (error) => {
      console.error("Error fetching areas:", error);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [activeTab]);

  useEffect(() => {
    if (!activeTab) {
      if (areas.length > 0) { // Only set loading if we expect workcenters
        setLoading(true);
      } else { // No areas, so no workcenters to load
        setWorkcenters([]);
        setLoading(false);
      }
      return;
    }

    setLoading(true);
    const q = query(collection(firestore, 'workcenters'), where('areaId', '==', activeTab));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const workcentersData: AreaWorkcenter[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        if (data.timeLoaded && data.timeLoaded.seconds) {
            data.timeLoaded = new Timestamp(data.timeLoaded.seconds, data.timeLoaded.nanoseconds).toDate();
        }
        if (data.calcCompleteTime && data.calcCompleteTime.seconds) {
            data.calcCompleteTime = new Timestamp(data.calcCompleteTime.seconds, data.calcCompleteTime.nanoseconds).toDate();
        }
        workcentersData.push({ id: doc.id, ...data } as AreaWorkcenter);
      });
      setWorkcenters(workcentersData);
      setLoading(false);
    }, (error) => {
        console.error(`Error fetching workcenters for area ${activeTab}:`, error);
        setLoading(false);
    });
    return () => unsubscribe();
  }, [activeTab, areas.length]);
  
  const handleSaveArea = async (areaName: string) => {
    try {
      await saveArea(areaName);
      toast({
        title: 'Area Added',
        description: `The area "${areaName}" has been successfully created.`,
      });
      setIsAddAreaDialogOpen(false);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to save the new area. Please try again.',
      });
    }
  };

  const handleSaveWorkcenter = async (workcenterData: Omit<AreaWorkcenter, 'id' | 'areaId'>) => {
    if (!activeTab) {
        toast({ variant: 'destructive', title: 'Error', description: 'No active area selected.' });
        return;
    }
    try {
      await saveWorkcenter(workcenterData, activeTab);
      toast({
        title: 'Workcenter Added',
        description: `The workcenter "${workcenterData.workcenter}" has been added to the area.`,
      });
      setIsAddWorkcenterDialogOpen(false);
    } catch (error) {
       toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to save the new workcenter. Please try again.',
      });
    }
  }

  if (loading && areas.length === 0) {
      return (
          <div className="flex items-center justify-center h-full">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <span className="ml-2">Loading...</span>
          </div>
      )
  }

  return (
    <div className="space-y-4">
        <AddAreaDialog 
            isOpen={isAddAreaDialogOpen}
            setIsOpen={setIsAddAreaDialogOpen}
            onSave={handleSaveArea}
        />
        <AddWorkcenterDialog
            isOpen={isAddWorkcenterDialogOpen}
            setIsOpen={setIsAddWorkcenterDialogOpen}
            onSave={handleSaveWorkcenter}
        />
      <h1 className="text-2xl font-bold">Areas</h1>
      
      <div className="flex border-b">
        <div className="flex items-center gap-4">
            {areas.map(area => (
                 <button 
                    key={area.id}
                    onClick={() => setActiveTab(area.id)}
                    className={`py-2 px-4 text-sm font-medium ${activeTab === area.id ? 'border-b-2 border-primary text-primary' : 'text-muted-foreground'}`}
                >
                    {area.name}
                </button>
            ))}
            <Button variant="ghost" size="sm" onClick={() => setIsAddAreaDialogOpen(true)}>
                <PlusSquare className="mr-2 h-4 w-4"/>
                New Area
            </Button>
        </div>
      </div>
      
      <div>
        <div className="flex justify-between items-center mb-2">
            <h2 className="text-lg font-semibold">{areas.find(a => a.id === activeTab)?.name} Overview</h2>
            <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4"/></Button>
                <Button variant="ghost" size="icon" onClick={() => setIsAddWorkcenterDialogOpen(true)} disabled={!activeTab}>
                    <PlusSquare className="h-4 w-4"/>
                </Button>
                <Button variant="ghost" size="icon"><Settings2 className="h-4 w-4"/></Button>
            </div>
        </div>
        <div className="border rounded-lg overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Workcenter</TableHead>
                <TableHead>Workcenter Code</TableHead>
                <TableHead>Part Number</TableHead>
                <TableHead>Job Number</TableHead>
                <TableHead>Job Quantity</TableHead>
                <TableHead>Target Pc/Hr</TableHead>
                <TableHead>Produced</TableHead>
                <TableHead>Target</TableHead>
                <TableHead>OEE</TableHead>
                <TableHead>Scrap Pcs</TableHead>
                <TableHead>Good %</TableHead>
                <TableHead>Machine Downtime</TableHead>
                <TableHead>Current Shift</TableHead>
                <TableHead>Time Loaded</TableHead>
                <TableHead>Calc Complete Time</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={16} className="text-center h-48">
                    <Loader2 className="h-6 w-6 animate-spin mx-auto text-primary" />
                  </TableCell>
                </TableRow>
              ) : (
                workcenters.map((wc) => (
                  <TableRow key={wc.id}>
                    <TableCell>
                      <Link href={`/areas/${activeTab}/${wc.workcenter.toLowerCase()}`} className="text-primary underline font-medium">
                        {wc.workcenter}
                      </Link>
                    </TableCell>
                    <TableCell>{wc.workcenterCode}</TableCell>
                    <TableCell>{wc.partNumber}</TableCell>
                    <TableCell>{wc.jobNo}</TableCell>
                    <TableCell>{wc.jobQty}</TableCell>
                    <TableCell>{wc.targetPcHr}</TableCell>
                    <TableCell>{wc.produced}</TableCell>
                    <TableCell>{wc.target}</TableCell>
                    <TableCell>{wc.oee.toFixed(2)}</TableCell>
                    <TableCell>{wc.scrapPcs}</TableCell>
                    <TableCell>{wc.goodPercent.toFixed(2)}</TableCell>
                    <TableCell>{wc.machineDowntime.toFixed(2)}</TableCell>
                    <TableCell>{wc.currentShift}</TableCell>
                    <TableCell>{format(new Date(wc.timeLoaded as Date), 'MM/dd HH:mm')}</TableCell>
                    <TableCell>{format(new Date(wc.calcCompleteTime as Date), 'M/d/yy HH:mm')}</TableCell>
                    <TableCell>
                      <Badge className="bg-green-200 text-green-800 hover:bg-green-300">
                        {wc.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
