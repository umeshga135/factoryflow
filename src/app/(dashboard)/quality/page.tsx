
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

const qualityFeatures = [
    { value: 'apqp', title: 'APQP', description: 'Manage Advanced Product Quality Planning documents and processes.' },
    { value: 'specs', title: 'Part Specifications', description: 'Define and control specifications for all parts.' },
    { value: 'flow', title: 'Process Flow Charts', description: 'Visualize and manage manufacturing process flows.' },
    { value: 'fmea', title: 'FMEA', description: 'Conduct Failure Mode and Effects Analysis.' },
    { value: 'control_plans', title: 'Control Plans', description: 'Document system and process controls.' },
    { value: 'check_sheets', title: 'Check Sheets', description: 'Create and manage data collection forms.' },
    { value: 'ppap', title: 'PPAP', description: 'Oversee the Production Part Approval Process.' },
    { value: 'supplier_quality', title: 'Supplier Quality', description: 'Manage supplier quality and SPPAP.' },
    { value: 'compliance', title: 'Compliance', description: 'Track and manage regulatory compliance documents.' },
    { value: 'documents', title: 'Specification Management', description: 'Central repository for all specification documents.' },
    { value: 'gage_control', title: 'Gage Control', description: 'Calibrate and manage measurement gages.' },
    { value: 'problem_control', title: 'Problem Control', description: 'Track and resolve quality issues.' },
    { value: 'deviations', title: 'Deviations', description: 'Manage temporary deviations from specifications.' },
    { value: 'improvement', title: 'Improvement Projects', description: 'Track continuous improvement initiatives.' },
    { value: 'testing', title: 'Test Tracking', description: 'Log and analyze product and material testing results.' },
];

function FeatureContent({ title, description }: { title: string, description: string }) {
    return (
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle>{title}</CardTitle>
                        <CardDescription>{description}</CardDescription>
                    </div>
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add New
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <p>Full functionality for {title} coming soon.</p>
                {/* Placeholder for table or other content */}
            </CardContent>
        </Card>
    )
}

export default function QualityPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Quality Management</h1>
        <p className="text-muted-foreground">
          Ensure products meet quality standards through inspections and testing.
        </p>
      </div>

       <Tabs defaultValue="apqp" className="flex flex-col md:flex-row gap-6">
        <TabsList className="flex-col h-auto p-2 w-full md:w-60 shrink-0">
          {qualityFeatures.map(feature => (
             <TabsTrigger key={feature.value} value={feature.value} className="w-full justify-start text-left h-auto py-2">
                <div>
                    <p className="font-medium">{feature.title}</p>
                    <p className="text-xs font-normal text-muted-foreground hidden lg:block">{feature.description.split('.')[0]}.</p>
                </div>
             </TabsTrigger>
          ))}
        </TabsList>
        <div className="flex-1">
            {qualityFeatures.map(feature => (
                <TabsContent key={feature.value} value={feature.value}>
                    <FeatureContent title={feature.title} description={feature.description} />
                </TabsContent>
            ))}
        </div>
      </Tabs>
    </div>
  );
}
