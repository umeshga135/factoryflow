
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function OperationActions({ status }: { status: string }) {
    return (
        <div className="space-y-4">
            <Card>
                <CardHeader>
                    <CardTitle className="text-base">Workcenter Status</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                    <Button variant="outline" size="sm">Change Status</Button>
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
                    <Button>Record Scrap</Button>
                </CardContent>
            </Card>
        </div>
    )
}
