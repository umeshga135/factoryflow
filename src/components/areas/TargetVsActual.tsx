
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUp } from "lucide-react";

interface TargetVsActualProps {
    data: {
        change: number;
        target: number;
        actual: number;
    }
}

export function TargetVsActual({ data }: TargetVsActualProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-base">Target Vs Actual (Current Shift)</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
                <div className="flex items-center justify-center text-green-500">
                    <ArrowUp className="h-10 w-10" />
                    <p className="text-4xl font-bold">{data.change}</p>
                </div>
                <div className="text-sm text-muted-foreground mt-2">
                    <p>Target: {data.target.toLocaleString()}</p>
                    <p>Actual: {data.actual.toLocaleString()}</p>
                </div>
            </CardContent>
        </Card>
    )
}
