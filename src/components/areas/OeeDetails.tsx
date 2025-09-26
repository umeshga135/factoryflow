
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface OeeDetailsProps {
    data: {
        availability: { actual: string; target: string };
        quality: { actual: string; target: string };
        performance: { actual: string; target: string };
        avgCycleTime: { actual: string; target: string };
    }
}

export function OeeDetails({ data }: OeeDetailsProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-base">OEE Details (Current Shift)</CardTitle>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Factor</TableHead>
                            <TableHead>Actual</TableHead>
                            <TableHead>Target</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <TableRow>
                            <TableCell>Availability</TableCell>
                            <TableCell>{data.availability.actual}</TableCell>
                            <TableCell>{data.availability.target}</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell>Quality</TableCell>
                            <TableCell>{data.quality.actual}</TableCell>
                            <TableCell>{data.quality.target}</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell>Performance</TableCell>
                            <TableCell>{data.performance.actual}</TableCell>
                            <TableCell>{data.performance.target}</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell>Avg Cycle Time</TableCell>
                            <TableCell>{data.avgCycleTime.actual}</TableCell>
                            <TableCell>{data.avgCycleTime.target}</TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
