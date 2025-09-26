
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

export default function ChangeStatusPage() {
    const params = useParams();
    const router = useRouter();
    const { toast } = useToast();
    const { areaId, workcenterId } = params;

    const handleStatusChange = (status: string) => {
        toast({
            title: "Status Updated",
            description: `Workcenter ${decodeURIComponent(workcenterId as string).toUpperCase()} status set to ${status}.`,
        });
        router.push(`/areas/${areaId}/${workcenterId}`);
    };

    return (
        <div className="space-y-4">
            <Link href={`/areas/${areaId}/${workcenterId}`} className="flex items-center text-sm text-muted-foreground hover:text-foreground">
                <ArrowLeft className="mr-2 h-4 w-4"/>
                Back to Workcenter
            </Link>
            <h1 className="text-2xl font-bold">Set Workcenter Status</h1>
            
            <Card>
                <CardContent className="p-6">
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <Button 
                            className="h-20 text-xl bg-gray-200 text-gray-800 hover:bg-gray-300"
                            onClick={() => handleStatusChange('Idle')}
                        >
                            Idle
                        </Button>
                        <Button 
                            className="h-20 text-xl bg-gray-200 text-gray-800 hover:bg-gray-300"
                            onClick={() => handleStatusChange('Off')}
                        >
                            Off
                        </Button>
                        <Button 
                            className="h-20 text-xl bg-red-200 text-red-800 hover:bg-red-300"
                            onClick={() => handleStatusChange('Problem')}
                        >
                            Problem
                        </Button>
                        <Button 
                            className="h-20 text-xl bg-green-200 text-green-800 hover:bg-green-300"
                             onClick={() => handleStatusChange('Production')}
                        >
                            Production
                        </Button>
                        <Button 
                            className="h-20 text-xl bg-blue-200 text-blue-800 hover:bg-blue-300"
                             onClick={() => handleStatusChange('Setup')}
                        >
                            Setup
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
