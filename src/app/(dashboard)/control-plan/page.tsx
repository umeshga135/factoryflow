
'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Printer, Edit, Plus } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';

const controlPlanData = {
  header: {
    controlPlanNumber: '22',
    controlPlanType: 'Production',
    partNumber: '22733521-B / EC-22733521',
    dateOrig: '3/6/2020',
    dateRev: '3/12/2020',
    keyContact: '',
    coreTeam: 'E. Sosnowski, C. Reilly, B. McGee, T. Nessen, D. Broccardo',
    customerEngineeringApprovalDate: '3/4/2020',
    partName: '22733521-B (Key Fob - Front Shell)',
    organizationPlantApprovalDate: '',
    customerQualityApprovalDate: '3/20/2020',
    organizationPlant: 'Edge Corporation / EDGE Main',
    organizationCode: '5864',
    otherApprovalDate: '',
  },
  lines: [
    {
      partProcessNumber: '10',
      operation: 'Mold/Cure Setup',
      machineDevice: 'Workcenter 1\nMolding Press 1\nMolding Press 2\nMP-Pack\nMolding Press - IoT',
      characteristics: [
        {
          no: '1',
          product: 'Has part been loaded to the fixture',
          process: '',
          specialCharClass: '',
          tolerance: 'Attribute',
          technique: 'Fixture',
          sampleSize: '1 pc',
          controlMethod: 'See Plex',
          reactionPlan: 'CD4 Gage Instructions',
        },
        {
          no: '2',
          product: 'Does Bushing fit into fixture slot for part',
          process: '',
          specialCharClass: '',
          tolerance: 'Attribute',
          technique: 'Fixture',
          sampleSize: '1 pc',
          controlMethod: 'Checksheet',
          reactionPlan: 'CD4 Gage Instructions',
        },
        {
          no: '3',
          product: 'Do pins fit properly',
          process: '',
          specialCharClass: '',
          tolerance: 'Attribute',
          technique: 'Fixture',
          sampleSize: '1 pc',
          controlMethod: 'Checksheet',
          reactionPlan: 'CD4 Gage Instructions',
        },
      ],
    },
    {
      partProcessNumber: '',
      operation: 'Mold/Cure\nIn Process - 60 minute check',
      machineDevice: '',
      characteristics: [
        {
          no: 'EC-1',
          product: 'Fob Height',
          process: '',
          specialCharClass: '',
          tolerance: '8.150 / 8.350 mm',
          technique: 'Calipers\nCAL-1\nCAL-2',
          sampleSize: '3 Per',
          controlMethod: 'Histogram',
          reactionPlan: 'Per QSP-120',
        },
        {
          no: 'EC-2',
          product: 'Fob width',
          process: '',
          specialCharClass: '',
          tolerance: '41.750 / 42.250 mm',
          technique: 'Calipers\nCAL-1\nCAL-2',
          sampleSize: '1 per Container',
          controlMethod: 'Histogram',
          reactionPlan: 'Per QSP-120',
        },
        {
          no: 'EC-3',
          product: 'Appearance',
          process: 'Free from visual defects to all outside part surfaces.',
          specialCharClass: '',
          tolerance: 'Attribute',
          technique: 'Visual',
          sampleSize: '1 per Container',
          controlMethod: 'Checksheet',
          reactionPlan: 'Per QSP-120',
        },
      ],
    },
  ],
};

const HeaderField = ({ label, value }: { label: string; value: string | undefined }) => (
  <div className="border-b border-gray-200 py-1">
    <p className="text-xs text-muted-foreground">{label}</p>
    <p className="text-sm font-medium">{value || '\u00A0'}</p>
  </div>
);

export default function ControlPlanPage() {
  const { header, lines } = controlPlanData;
  const { toast } = useToast();

  const handlePrint = () => {
    window.print();
  };

  const handleFeatureClick = (featureName: string) => {
    toast({
      title: 'Feature Coming Soon',
      description: `${featureName} functionality will be implemented soon.`,
    });
  };


  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Control Plan Lines</h1>
        <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => handleFeatureClick('Add')}><Plus className="mr-2"/>Add</Button>
            <Button variant="outline" onClick={() => handleFeatureClick('Edit')}><Edit className="mr-2"/>Edit</Button>
            <Button variant="outline" onClick={handlePrint}><Printer className="mr-2"/>Print</Button>
            <Button variant="outline" onClick={() => handleFeatureClick('Edit Specification')}>Edit Specification</Button>
        </div>
      </div>
       <div className="border-b">
            <nav className="-mb-px flex space-x-6">
                <Link href="#" className="py-2 px-1 border-b-2 border-transparent text-sm font-medium text-muted-foreground hover:text-foreground">Conversions</Link>
                <Link href="#" className="py-2 px-1 border-b-2 border-transparent text-sm font-medium text-muted-foreground hover:text-foreground">Conversions Setup</Link>
                <Link href="#" className="py-2 px-1 border-b-2 border-transparent text-sm font-medium text-muted-foreground hover:text-foreground">Customer View</Link>
                <Link href="#" className="py-2 px-1 border-b-2 border-transparent text-sm font-medium text-muted-foreground hover:text-foreground">Checksheet</Link>
                <Link href="#" className="py-2 px-1 border-b-2 border-primary text-sm font-medium text-primary">Control Plan</Link>
                <Link href="#" className="py-2 px-1 border-b-2 border-transparent text-sm font-medium text-muted-foreground hover:text-foreground">Customer Part</Link>
                <Link href="#" className="py-2 px-1 border-b-2 border-transparent text-sm font-medium text-muted-foreground hover:text-foreground">FMEA 22</Link>
            </nav>
        </div>

      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 text-sm">
            <div className="space-y-1">
                <HeaderField label="Control Plan Number" value={header.controlPlanNumber} />
                <HeaderField label="Date (Orig.)" value={header.dateOrig} />
                <HeaderField label="Core Team" value={header.coreTeam} />
                <HeaderField label="Organization/Plant Approval Date (if Req'd)" value={header.organizationPlantApprovalDate} />
                <HeaderField label="Organization Code" value={header.organizationCode} />
            </div>
            <div className="space-y-1">
                <HeaderField label="Control Plan Type" value={header.controlPlanType} />
                <HeaderField label="Date (Rev.)" value={header.dateRev} />
                <HeaderField label="Customer Engineering Approval Date (If Req'd)" value={header.customerEngineeringApprovalDate} />
                <HeaderField label="Customer Quality Approval Date (If Req'd)" value={header.customerQualityApprovalDate} />
                <HeaderField label="Other Approval date (If Req'd)" value={header.otherApprovalDate} />
            </div>
            <div className="space-y-1">
                <HeaderField label="Part Number/Latest Change Level(Internal/Externa" value={header.partNumber} />
                <HeaderField label="Key Contact/Phone" value={header.keyContact} />
                <HeaderField label="Part Name/Description" value={header.partName} />
                <HeaderField label="Organization/Plant" value={header.organizationPlant} />
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table className="min-w-full divide-y divide-gray-200">
              <TableHeader className="bg-muted">
                <TableRow>
                  <TableHead className="w-[5%] align-top">Part/Process Number</TableHead>
                  <TableHead className="w-[10%] align-top">Operation</TableHead>
                  <TableHead className="w-[10%] align-top">Machine / Device</TableHead>
                  <TableHead colSpan={4} className="text-center align-top">Characteristics</TableHead>
                  <TableHead colSpan={4} className="text-center align-top">Methods</TableHead>
                </TableRow>
                <TableRow className="bg-muted/50">
                    <TableHead></TableHead>
                    <TableHead></TableHead>
                    <TableHead></TableHead>
                    <TableHead className="w-[5%]">No.</TableHead>
                    <TableHead className="w-[15%]">Product</TableHead>
                    <TableHead className="w-[15%]">Process</TableHead>
                    <TableHead className="w-[5%]">Special Char. Class</TableHead>
                    <TableHead className="w-[10%]">Product / Process Specification Tolerance</TableHead>
                    <TableHead className="w-[10%]">Evaluation Measurement Technique</TableHead>
                    <TableHead className="w-[5%]">Sample Size / Freq.</TableHead>
                    <TableHead className="w-[5%]">Control Method</TableHead>
                    <TableHead className="w-[10%]">Reaction Plan / Corrective Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {lines.map((line, lineIndex) => (
                  <>
                    {line.characteristics.map((char, charIndex) => (
                      <TableRow key={`${lineIndex}-${charIndex}`}>
                        {charIndex === 0 && (
                          <>
                            <TableCell rowSpan={line.characteristics.length} className="align-top border-r whitespace-pre-wrap">{line.partProcessNumber}</TableCell>
                            <TableCell rowSpan={line.characteristics.length} className="align-top border-r whitespace-pre-wrap">{line.operation}</TableCell>
                            <TableCell rowSpan={line.characteristics.length} className="align-top border-r whitespace-pre-wrap">{line.machineDevice}</TableCell>
                          </>
                        )}
                        <TableCell className="border-r">{char.no}</TableCell>
                        <TableCell className="border-r">{char.product}</TableCell>
                        <TableCell className="border-r whitespace-pre-wrap">{char.process}</TableCell>
                        <TableCell className="border-r">{char.specialCharClass}</TableCell>
                        <TableCell className="border-r whitespace-pre-wrap">{char.tolerance}</TableCell>
                        <TableCell className="border-r whitespace-pre-wrap">{char.technique}</TableCell>
                        <TableCell className="border-r">{char.sampleSize}</TableCell>
                        <TableCell className="border-r">{char.controlMethod}</TableCell>
                        <TableCell onClick={() => handleFeatureClick(`Reaction Plan: ${char.reactionPlan}`)} className="text-blue-600 underline cursor-pointer">{char.reactionPlan}</TableCell>
                      </TableRow>
                    ))}
                    {lineIndex < lines.length - 1 && <TableRow><TableCell colSpan={12} className="p-0 h-1 bg-gray-300"></TableCell></TableRow>}
                  </>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

