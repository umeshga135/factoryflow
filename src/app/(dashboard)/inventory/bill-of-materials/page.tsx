
import { getAllBoms } from '@/app/actions/inventory';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { InteractiveBomTable } from '@/components/inventory/interactive-bom-table';

export default async function BillOfMaterialsListPage() {
    const boms = await getAllBoms();

    return (
        <div className="space-y-4">
            <div>
                <h1 className="text-2xl font-bold">Bill of Materials</h1>
                <p className="text-muted-foreground">
                    Manage the components and sub-assemblies for all your products.
                </p>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>Master Bill of Materials</CardTitle>
                    <CardDescription>
                        This is a hierarchical list of all assemblies. Expand any item to see its components.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                   <InteractiveBomTable initialBoms={boms} />
                </CardContent>
            </Card>
        </div>
    );
}
