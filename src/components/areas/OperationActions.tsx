
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { RecordScrapDialog } from "./RecordScrapDialog";

export function OperationActions({ status }: { status: string }) {
    const params = useParams();
    const { areaId, workcenterId } = params;
    const [isScrapDialogOpen, setIsScrapDialogOpen] = useState(false);

    return (
        <div className="space-y-4">
            <RecordScrapDialog isOpen={isScrapDialogOpen} setIsOpen={setIsScrapDialogOpen} />
            <Card>
                <CardHeader>
                    <CardTitle className="text-base">Workcenter Status</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                    <Link href={`/areas/${areaId}/${workcenterId}/change-status`}>
                        <Button variant="outline" size="sm" className="w-full">Change Status</Button>
                    </Link>
                    <div className="bg-green-200 text-green-900 font-semibold p-2 rounded-md text-center">{status}</div>
                    <p className="text-xs text-muted-foreground">Last Status: Production</p>
                    <p className="text-xs text-muted-foreground">Response:</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="text-base">Setup Interaction</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-2">
                    <Button>Change Setup</Button>
                    <Button>Clear Setup</Button>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="text-base">Scrap A Part</CardTitle>
                </CardHeader>
                <CardContent>
                    <Button onClick={() => setIsScrapDialogOpen(true)}>Record Scrap</Button>
                </CardContent>
            </Card>
        </div>
    )
}
