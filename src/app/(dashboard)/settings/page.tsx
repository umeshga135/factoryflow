
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { toast } from "@/hooks/use-toast";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, PlusCircle, Trash2, Pencil, Loader2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useState } from "react";
import { regions as initialRegions, plants as initialPlants } from "@/lib/data";
import type { Region, Plant } from "@/lib/types";
import { AddEditRegionDialog } from "@/components/settings/add-edit-region-dialog";
import { AddEditPlantDialog } from "@/components/settings/add-edit-plant-dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { seedDatabase } from "@/app/actions/settings";

export default function SettingsPage() {
  const [regions, setRegions] = useState<Region[]>(initialRegions);
  const [plants, setPlants] = useState<Plant[]>(initialPlants);
  const [isSeeding, setIsSeeding] = useState(false);

  const [isRegionDialogOpen, setIsRegionDialogOpen] = useState(false);
  const [regionToEdit, setRegionToEdit] = useState<Region | null>(null);

  const [isPlantDialogOpen, setIsPlantDialogOpen] = useState(false);
  const [plantToEdit, setPlantToEdit] = useState<Plant | null>(null);

  const handleSaveChanges = () => {
    toast({
        title: "Settings Saved",
        description: "Your new settings have been successfully saved.",
    });
  };

  const handleSeedDatabase = async () => {
    setIsSeeding(true);
    try {
      await seedDatabase();
      toast({
        title: "Database Seeded",
        description: "The database has been successfully seeded with sample data.",
      });
    } catch (error) {
       toast({
        variant: "destructive",
        title: "Seeding Failed",
        description: "An error occurred while seeding the database.",
      });
    } finally {
        setIsSeeding(false);
    }
  }

  // Region Handlers
  const handleAddRegion = () => {
    setRegionToEdit(null);
    setIsRegionDialogOpen(true);
  };

  const handleEditRegion = (region: Region) => {
    setRegionToEdit(region);
    setIsRegionDialogOpen(true);
  };

  const handleDeleteRegion = (regionId: string) => {
    setRegions(prev => prev.filter(r => r.id !== regionId));
    // Also delete plants associated with this region
    setPlants(prev => prev.filter(p => p.regionId !== regionId));
  };

  const handleSaveRegion = (region: Pick<Region, 'name'> & { id?: string }) => {
    if (regionToEdit) {
      setRegions(prev => prev.map(r => r.id === regionToEdit.id ? { ...regionToEdit, name: region.name } : r));
    } else {
      const newId = region.name.toLowerCase().replace(/\s/g, '-').slice(0, 5);
      setRegions(prev => [...prev, { id: newId, name: region.name }]);
    }
  };

  // Plant Handlers
  const handleAddPlant = () => {
    setPlantToEdit(null);
    setIsPlantDialogOpen(true);
  };

  const handleEditPlant = (plant: Plant) => {
    setPlantToEdit(plant);
    setIsPlantDialogOpen(true);
  };

  const handleDeletePlant = (plantId: string) => {
    setPlants(prev => prev.filter(p => p.id !== plantId));
  };

  const handleSavePlant = (plant: Pick<Plant, 'name' | 'regionId'> & { id?: string }) => {
    if (plantToEdit) {
        setPlants(prev => prev.map(p => (p.id === plantToEdit.id ? { ...plantToEdit, ...plant } : p)));
    } else {
      const newId = `p${plants.length + 1}`;
      setPlants(prev => [...prev, { ...plant, id: newId }]);
    }
  };
  
  return (
    <div className="space-y-8">
      <AddEditRegionDialog
        isOpen={isRegionDialogOpen}
        setIsOpen={setIsRegionDialogOpen}
        onSave={handleSaveRegion}
        region={regionToEdit}
      />
      <AddEditPlantDialog
        isOpen={isPlantDialogOpen}
        setIsOpen={setIsPlantDialogOpen}
        onSave={handleSavePlant}
        plant={plantToEdit}
        regions={regions}
      />

      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account and application settings.
        </p>
      </div>
      
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>General</CardTitle>
            <CardDescription>
              Update your account details and general preferences.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input id="username" defaultValue="Admin" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue="admin@factoryflow.io" disabled />
            </div>
             <div className="space-y-2">
              <Label htmlFor="date-format">Date Format</Label>
              <Select defaultValue="mm-dd-yyyy">
                <SelectTrigger id="date-format">
                  <SelectValue placeholder="Select date format" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mm-dd-yyyy">MM/DD/YYYY</SelectItem>
                  <SelectItem value="dd-mm-yyyy">DD/MM/YYYY</SelectItem>
                  <SelectItem value="yyyy-mm-dd">YYYY-MM-DD</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="language">Language</Label>
              <Select defaultValue="en">
                <SelectTrigger id="language">
                  <SelectValue placeholder="Select language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="es">Español</SelectItem>
                  <SelectItem value="de">Deutsch</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Feature Flags</CardTitle>
            <CardDescription>
              Enable or disable specific application features.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="predictive-ai">Predictive AI Module</Label>
                <p className="text-sm text-muted-foreground">Enable the predictive maintenance AI.</p>
              </div>
              <Switch id="predictive-ai" defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="real-time-alerts">Real-time Alerts</Label>
                <p className="text-sm text-muted-foreground">Receive live alerts for machine issues.</p>
              </div>
              <Switch id="real-time-alerts" defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="detailed-reporting">Detailed Reporting</Label>
                <p className="text-sm text-muted-foreground">Generate in-depth analysis reports.</p>
              </div>
              <Switch id="detailed-reporting" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>
              Manage how you receive notifications.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
             <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="email-notifications">Email Notifications</Label>
                <p className="text-sm text-muted-foreground">Receive alerts via email.</p>
              </div>
              <Switch id="email-notifications" defaultChecked />
            </div>
             <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="push-notifications" className="text-muted-foreground/70">Push Notifications</Label>
                <p className="text-sm text-muted-foreground/70">Get notifications on your device (coming soon).</p>
              </div>
              <Switch id="push-notifications" disabled />
            </div>
            <div className="space-y-3">
              <Label>Minimum Alert Severity</Label>
               <RadioGroup defaultValue="medium" className="flex space-x-4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="low" id="low" />
                  <Label htmlFor="low" className="font-normal">Low</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="medium" id="medium" />
                  <Label htmlFor="medium" className="font-normal">Medium</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="high" id="high" />
                  <Label htmlFor="high" className="font-normal">High</Label>
                </div>
              </RadioGroup>
            </div>
          </CardContent>
        </Card>
      </div>

       <div className="grid gap-8 md:grid-cols-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Regions</CardTitle>
                    <CardDescription>Manage geographical regions for your plants.</CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={handleAddRegion}><PlusCircle className="mr-2" /> Add Region</Button>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Region ID</TableHead>
                            <TableHead>Region Name</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {regions.map(region => (
                            <TableRow key={region.id}>
                                <TableCell>{region.id}</TableCell>
                                <TableCell>{region.name}</TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="icon" onClick={() => handleEditRegion(region)}><Pencil className="h-4 w-4"/></Button>
                                    <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                            <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-destructive"/></Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Are you sure you want to delete this region?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    This action cannot be undone. This will permanently delete the region and all plants associated with it.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction onClick={() => handleDeleteRegion(region.id)}>Delete</AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Plants</CardTitle>
                    <CardDescription>Manage individual factory plants within regions.</CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={handleAddPlant}><PlusCircle className="mr-2" /> Add Plant</Button>
            </CardHeader>
            <CardContent>
                 <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Plant ID</TableHead>
                            <TableHead>Plant Name</TableHead>
                            <TableHead>Region</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {plants.map(plant => (
                            <TableRow key={plant.id}>
                                <TableCell>{plant.id}</TableCell>
                                <TableCell>{plant.name}</TableCell>
                                <TableCell>{regions.find(r => r.id === plant.regionId)?.name}</TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="icon" onClick={() => handleEditPlant(plant)}><Pencil className="h-4 w-4"/></Button>
                                    <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                            <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-destructive"/></Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Are you sure you want to delete this plant?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    This action cannot be undone. This will permanently delete the plant.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction onClick={() => handleDeletePlant(plant.id)}>Delete</AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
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
                <CardTitle>Developer</CardTitle>
                <CardDescription>Actions for development and testing purposes.</CardDescription>
            </CardHeader>
            <CardContent>
                <Button onClick={handleSeedDatabase} disabled={isSeeding}>
                    {isSeeding ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Seeding...
                        </>
                    ) : (
                        "Seed Database"
                    )}
                </Button>
                <p className="text-sm text-muted-foreground mt-2">
                    Populate the Firestore database with sample data. This will overwrite existing data.
                </p>
            </CardContent>
        </Card>

       <div className="flex justify-end">
            <Button onClick={handleSaveChanges}>Save Changes</Button>
        </div>
    </div>
  );
}

    

    
