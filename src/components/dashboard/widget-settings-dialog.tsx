
'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Minus, Plus, Link } from 'lucide-react';
import { SelectVariableDialog } from './select-variable-dialog';
import type { Sensor } from '@/lib/types';

const formSchema = z.object({
  name: z.string(),
  font: z.string(),
  decimalPoints: z.string(),
  dateFormat: z.string(),
  rangeMin: z.coerce.number(),
  rangeMax: z.coerce.number(),
  color: z.string(),
  backgroundColor: z.string(),
});

interface WidgetSettingsDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  widget: { name: string };
  onSave: (settings: any) => void;
}

export function WidgetSettingsDialog({ isOpen, setIsOpen, widget, onSave }: WidgetSettingsDialogProps) {
  const [isSelectVariableOpen, setIsSelectVariableOpen] = useState(false);
  const [selectedVariable, setSelectedVariable] = useState<Sensor | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: `${widget.name} widget`,
      font: 'nunito',
      decimalPoints: 'auto',
      dateFormat: 'dashboard',
      rangeMin: 0,
      rangeMax: 100,
      color: 'widget',
      backgroundColor: 'logic',
    },
  });
  
  useEffect(() => {
      if (isOpen) {
          setSelectedVariable(null);
      }
  }, [isOpen]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    onSave({...values, variable: selectedVariable});
    setIsOpen(false);
  }
  
  const handleVariableSelect = (variable: Sensor) => {
    setSelectedVariable(variable);
    setIsSelectVariableOpen(false);
  }

  return (
    <>
        <SelectVariableDialog 
            isOpen={isSelectVariableOpen} 
            setIsOpen={setIsSelectVariableOpen}
            onSelect={handleVariableSelect}
        />
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-lg p-0">
            <DialogHeader className="p-6 pb-0" style={{backgroundColor: '#00bcd4'}}>
            <DialogTitle className="text-xl font-normal text-white">{widget.name} widget</DialogTitle>
            <p className="text-3xl font-light text-white pb-2">{selectedVariable ? selectedVariable.name : widget.name}</p>
            </DialogHeader>
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
                <Tabs defaultValue="settings">
                <div className="px-6 border-b">
                    <TabsList className="grid w-full grid-cols-2 bg-transparent p-0">
                    <TabsTrigger value="settings" className="rounded-none data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-cyan-500 bg-transparent text-muted-foreground data-[state=active]:text-cyan-500">SETTINGS</TabsTrigger>
                    <TabsTrigger value="appearance" className="rounded-none data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-cyan-500 bg-transparent text-muted-foreground data-[state=active]:text-cyan-500">APPEARANCE</TabsTrigger>
                    </TabsList>
                </div>
                <TabsContent value="settings" className="p-6">
                    <div className="space-y-4">
                        <div className="grid grid-cols-3 items-center gap-4">
                            <FormLabel className="text-right">Variable</FormLabel>
                            <div className="col-span-2">
                                <Button type="button" variant="outline" className="w-full justify-between" onClick={() => setIsSelectVariableOpen(true)}>
                                    {selectedVariable ? selectedVariable.name : 'Select a variable'}
                                    <Link className="h-4 w-4"/>
                                </Button>
                            </div>
                        </div>
                    </div>
                </TabsContent>
                <TabsContent value="appearance" className="p-6">
                    <div className="space-y-4">
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                        <FormItem className="grid grid-cols-3 items-center gap-4">
                            <FormLabel className="text-right">Name</FormLabel>
                            <FormControl className="col-span-2">
                            <Input {...field} />
                            </FormControl>
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="font"
                        render={({ field }) => (
                        <FormItem className="grid grid-cols-3 items-center gap-4">
                            <FormLabel className="text-right">Font</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value} className="col-span-2">
                            <FormControl>
                                <SelectTrigger><SelectValue /></SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="nunito">Nunito</SelectItem>
                                <SelectItem value="inter">Inter</SelectItem>
                                <SelectItem value="arial">Arial</SelectItem>
                            </SelectContent>
                            </Select>
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="decimalPoints"
                        render={({ field }) => (
                        <FormItem className="grid grid-cols-3 items-center gap-4">
                            <FormLabel className="text-right">Decimal points</FormLabel>
                            <div className="col-span-2 flex items-center border rounded-md">
                            <Button type="button" variant="ghost" size="icon" className="h-9 w-9 border-r rounded-r-none"><Minus className="h-4 w-4"/></Button>
                                <Input {...field} className="w-full text-center border-none focus-visible:ring-0 h-9" />
                                <Button type="button" variant="ghost" size="icon" className="h-9 w-9 border-l rounded-l-none"><Plus className="h-4 w-4"/></Button>
                            </div>
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="dateFormat"
                        render={({ field }) => (
                        <FormItem className="grid grid-cols-3 items-center gap-4">
                            <FormLabel className="text-right">Date format</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value} className="col-span-2">
                            <FormControl>
                                <SelectTrigger><SelectValue /></SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="dashboard">Set by dashboard</SelectItem>
                                <SelectItem value="mm/dd/yyyy">MM/DD/YYYY</SelectItem>
                                <SelectItem value="dd/mm/yyyy">DD/MM/YYYY</SelectItem>
                            </SelectContent>
                            </Select>
                        </FormItem>
                        )}
                    />
                    <div className="grid grid-cols-3 items-center gap-4">
                        <FormLabel className="text-right">Range</FormLabel>
                        <div className="col-span-2 grid grid-cols-2 gap-2">
                        <FormField
                            control={form.control}
                            name="rangeMin"
                            render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                <Input type="number" {...field} />
                                </FormControl>
                            </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="rangeMax"
                            render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                <Input type="number" {...field} />
                                </FormControl>
                            </FormItem>
                            )}
                        />
                        </div>
                    </div>
                    <FormField
                        control={form.control}
                        name="color"
                        render={({ field }) => (
                        <FormItem className="grid grid-cols-3 items-center gap-4">
                            <FormLabel className="text-right">Color</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value} className="col-span-2">
                            <FormControl>
                                <SelectTrigger><SelectValue /></SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="widget">Set by widget</SelectItem>
                                <SelectItem value="variable">Set by variable</SelectItem>
                            </SelectContent>
                            </Select>
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="backgroundColor"
                        render={({ field }) => (
                            <FormItem className="grid grid-cols-3 items-center gap-4">
                                <FormLabel className="text-right">Background color</FormLabel>
                                <div className="col-span-2">
                                    <Button type="button" variant="outline" className="w-full justify-between">
                                        Color logic
                                        <Plus className="h-4 w-4"/>
                                    </Button>
                                </div>
                            </FormItem>
                        )}
                        />
                    </div>
                </TabsContent>
                </Tabs>
                <DialogFooter className="bg-muted px-6 py-4">
                <Button type="button" variant="ghost" onClick={() => setIsOpen(false)}>CANCEL</Button>
                <Button type="submit" className="bg-cyan-500 hover:bg-cyan-600">SAVE</Button>
                </DialogFooter>
            </form>
            </Form>
        </DialogContent>
        </Dialog>
    </>
  );
}

    