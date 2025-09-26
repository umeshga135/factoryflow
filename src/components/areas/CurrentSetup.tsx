
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";

interface CurrentSetupProps {
    data: {
        partNumber: string;
        operation: string;
        targetRate: string;
        pcsProduced: number;
        pcsScrapped: number;
    }
}

export function CurrentSetup({ data }: CurrentSetupProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-base">Current Setup</CardTitle>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableBody>
                        <TableRow>
                            <TableCell className="font-medium">Part Number</TableCell>
                            <TableCell>{data.partNumber}</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell className="font-medium">Operation</TableCell>
                            <TableCell>{data.operation}</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell className="font-medium">Target Rate</TableCell>
                            <TableCell>{data.targetRate}</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell className="font-medium">Pcs Produced</TableCell>
                            <TableCell>{data.pcsProduced}</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell className="font-medium">Pcs Scrapped</TableCell>
                            <TableCell>{data.pcsScrapped}</TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
