
'use client';

import { useState, useEffect } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { firestore } from '@/lib/firebase';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { OeeChart } from "@/components/areas/OeeChart";
import { OperationActions } from "@/components/areas/OperationActions";
import { PartsPerHourChart } from "@/components/areas/PartsPerHourChart";
import { PartsPerDayChart } from "@/components/areas/PartsPerDayChart";
import { TargetVsActual } from "@/components/areas/TargetVsActual";
import { CurrentSetup } from "@/components/areas/CurrentSetup";
import { OeeDetails } from "@/components/areas/OeeDetails";
import { RealtimeStatusTimeline } from "@/components/areas/RealtimeStatusTimeline";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Home, Loader2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Whiteboard } from "@/components/areas/Whiteboard";
import { whiteboardData } from "@/lib/whiteboard-data";
import type { WorkcenterData } from '@/lib/types';
import { mixerWorkcenterData } from '@/lib/workcenter-data'; // For default/fallback data

export default function WorkcenterPage({ params }: { params: { areaId: string, workcenterId: string } }) {
    const workcenterId = decodeURIComponent(params.workcenterId);
    const [data, setData] = useState<WorkcenterData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!workcenterId) return;

        setLoading(true);
        const docRef = doc(firestore, 'workcenter_operations', workcenterId);
        const unsubscribe = onSnapshot(docRef, (docSnap) => {
            if (docSnap.exists()) {
                setData(docSnap.data() as WorkcenterData);
            } else {
                console.warn(`No data found for workcenter: ${workcenterId}. Using default.`);
                setData(mixerWorkcenterData); // Fallback to default data
            }
            setLoading(false);
        }, (error) => {
            console.error(`Error fetching workcenter data for ${workcenterId}:`, error);
            setData(mixerWorkcenterData); // Fallback on error
            setLoading(false);
        });

        return () => unsubscribe();
    }, [workcenterId]);

    if (loading || !data) {
        return (
            <div className="flex items-center justify-center h-full">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <span className="ml-2">Loading Workcenter Data...</span>
            </div>
        )
    }

    return (
        <div className="space-y-4">
            <Breadcrumb>
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink href="/dashboard"><Home className="h-4 w-4" /></BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbLink href="/areas">{decodeURIComponent(params.areaId)}</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <span className="font-medium text-foreground">{workcenterId.toUpperCase()}</span>
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>
            
            <Tabs defaultValue="graph">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Operation</h1>
                    <TabsList>
                        <TabsTrigger value="graph">Graph</TabsTrigger>
                        <TabsTrigger value="whiteboard">Whiteboard</TabsTrigger>
                    </TabsList>
                </div>

                <TabsContent value="graph">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mt-4">
                        <div className="lg:col-span-3 space-y-4">
                            <OeeChart value={data.oeeDay} />
                            <TargetVsActual data={data.targetVsActual} />
                        </div>
                        <div className="lg:col-span-3">
                            <OperationActions status={data.workcenterStatus} />
                        </div>
                        <div className="lg:col-span-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                            <PartsPerHourChart data={data.partsPerHour} />
                            <PartsPerDayChart data={data.partsPerDay} />
                            <CurrentSetup data={data.currentSetup} />
                            <OeeDetails data={data.oeeDetails} />
                        </div>
                    </div>
                    <RealtimeStatusTimeline data={data.realtimeStatusTimeline} />
                </TabsContent>

                <TabsContent value="whiteboard">
                    <Whiteboard data={whiteboardData} />
                </TabsContent>
            </Tabs>
        </div>
    );
}
