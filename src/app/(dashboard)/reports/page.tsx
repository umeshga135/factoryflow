import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FileText } from "lucide-react";

export default function ReportsPage() {
  return (
    <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-bold">Reports</h1>
          <p className="text-muted-foreground">
            Generate and view reports based on machine data.
          </p>
        </div>
        <Card className="flex flex-col items-center justify-center p-8 text-center min-h-[400px]">
            <CardHeader>
                <div className="mx-auto bg-secondary p-4 rounded-full">
                    <FileText className="h-12 w-12 text-muted-foreground" />
                </div>
                <CardTitle className="mt-4">Reporting Module</CardTitle>
                <CardDescription>
                    This feature is under development. Soon you'll be able to generate custom reports.
                </CardDescription>
            </CardHeader>
        </Card>
    </div>
  );
}
