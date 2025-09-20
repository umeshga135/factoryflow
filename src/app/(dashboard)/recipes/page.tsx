import { recipes } from '@/lib/recipes-data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Package, Wrench, DollarSign, Microscope, CheckCircle, Percent, PlusCircle, Trash2, Pencil } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';

export default function RecipesPage() {
  const recipe = recipes[0]; // Displaying the first recipe for now

  const totalProcessCost = recipe.processSteps.reduce((acc, step) => acc + step.cost, 0);
  const totalProcessTime = recipe.processSteps.reduce((acc, step) => acc + step.duration, 0);
  const totalMaterialCost = recipe.rawMaterials.reduce((acc, material) => acc + material.cost, 0);
  const totalCost = totalProcessCost + totalMaterialCost;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
            <h1 className="text-2xl font-bold">Complex Recipes</h1>
            <p className="text-muted-foreground">
            Detailed cost and process analysis for assemblies.
            </p>
        </div>
         <div className="flex items-center gap-2">
          <Button variant="outline">
            <Pencil className="mr-2 h-4 w-4" />
            Edit Recipe
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-xl">{recipe.name}</CardTitle>
              <CardDescription>Assembly: {recipe.assemblyName}</CardDescription>
            </div>
            <div className="text-right">
                <p className="text-sm text-muted-foreground">Finished Product Price</p>
                <p className="text-2xl font-bold text-primary">${recipe.finishProductPrice.toFixed(2)}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid gap-8">
          
          <div className="grid md:grid-cols-3 gap-4 text-center">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Total Cost</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">${totalCost.toFixed(2)}</p>
                <p className="text-xs text-muted-foreground">Per Unit</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Process Cost</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">${totalProcessCost.toFixed(2)}</p>
                <p className="text-xs text-muted-foreground">{totalProcessTime} mins total</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Material Cost</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">${totalMaterialCost.toFixed(2)}</p>
                <p className="text-xs text-muted-foreground">{recipe.rawMaterials.length} materials</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                    <CardTitle className="flex items-center gap-2">
                    <Wrench className="h-5 w-5" />
                    <span>Process Steps</span>
                    </CardTitle>
                    <Button variant="outline" size="sm">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add Step
                    </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Step</TableHead>
                      <TableHead>Machine</TableHead>
                      <TableHead className="text-right">Time (min)</TableHead>
                      <TableHead className="text-right">Cost</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recipe.processSteps.map((step) => (
                      <TableRow key={step.id}>
                        <TableCell className="font-medium">{step.name}</TableCell>
                        <TableCell>{step.machine || 'N/A'}</TableCell>
                        <TableCell className="text-right">{step.duration}</TableCell>
                        <TableCell className="text-right">${step.cost.toFixed(2)}</TableCell>
                        <TableCell className="text-right">
                           <Button variant="ghost" size="icon" className="h-8 w-8">
                                <Pencil className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive">
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
             <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                    <CardTitle className="flex items-center gap-2">
                    <Package className="h-5 w-5" />
                    <span>Raw Materials</span>
                    </CardTitle>
                    <Button variant="outline" size="sm">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add Material
                    </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Material</TableHead>
                      <TableHead>Supplier</TableHead>
                      <TableHead className="text-right">Cost</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recipe.rawMaterials.map((material) => (
                      <TableRow key={material.id}>
                        <TableCell className="font-medium">{material.name}</TableCell>
                        <TableCell>{material.supplier}</TableCell>
                        <TableCell className="text-right">${material.cost.toFixed(2)}</TableCell>
                        <TableCell className="text-right">
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                <Pencil className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive">
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>

          <Card>
             <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Microscope className="h-5 w-5" />
                  <span>Quality & Output Report</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <span className="text-muted-foreground flex items-center gap-2"><CheckCircle className="h-4 w-4"/> First Pass Yield</span>
                        <span className="font-bold text-lg">{(recipe.qualityReport.firstPassYield * 100).toFixed(1)}%</span>
                    </div>
                    <Progress value={recipe.qualityReport.firstPassYield * 100} />
                    <div className="flex items-center justify-between">
                        <span className="text-muted-foreground flex items-center gap-2"><Percent className="h-4 w-4"/> Defect Rate</span>
                        <span className="font-bold text-lg">{(recipe.qualityReport.defectRate * 100).toFixed(1)}%</span>
                    </div>
                    <Progress value={recipe.qualityReport.defectRate * 100} variant="destructive" />
                     <div className="flex items-center justify-between pt-2">
                        <span className="text-muted-foreground">Products Out</span>
                        <span className="font-bold text-lg">{recipe.productsOut} units</span>
                    </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Common Defects Breakdown</h4>
                  <div className="space-y-2">
                    {recipe.qualityReport.commonDefects.map(defect => (
                      <div key={defect.type} className="flex justify-between items-center text-sm">
                        <span>{defect.type}</span>
                        <Badge variant="secondary">{defect.percentage.toFixed(1)}%</Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
          </Card>
        </CardContent>
        <CardFooter className="text-xs text-muted-foreground">
            All costs are estimates based on the current recipe configuration.
        </CardFooter>
      </Card>
    </div>
  );
}
