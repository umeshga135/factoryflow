
'use client';

import { useState } from 'react';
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
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '../ui/badge';
import { X } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(1, 'This field is required'),
  description: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

interface CreateReportDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onReportCreated: (reportName: string) => void;
}

export function CreateReportDialog({ isOpen, setIsOpen, onReportCreated }: CreateReportDialogProps) {
  const { toast } = useToast();
  const [tagInput, setTagInput] = useState('');
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      description: '',
      tags: [],
    },
  });

  const tags = form.watch('tags') || [];

  const handleAddTag = () => {
    if (tagInput && !tags.includes(tagInput)) {
      form.setValue('tags', [...tags, tagInput]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    form.setValue('tags', tags.filter(tag => tag !== tagToRemove));
  }

  function onSubmit(values: z.infer<typeof formSchema>) {
    toast({
      title: 'Report Created',
      description: `The report "${values.name}" has been successfully created.`,
    });
    setIsOpen(false);
    onReportCreated(values.name);
    form.reset();
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-lg p-0">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="text-2xl text-center font-normal">Create new Report</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <Tabs defaultValue="settings">
              <div className="px-6">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="settings">SETTINGS</TabsTrigger>
                    <TabsTrigger value="scheduling">SCHEDULING</TabsTrigger>
                </TabsList>
              </div>
              <TabsContent value="settings" className="p-6">
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem className="grid grid-cols-4 items-center gap-4">
                        <FormLabel className="text-right">Name</FormLabel>
                        <div className="col-span-3">
                          <FormControl>
                            <Input placeholder="Name here" {...field} />
                          </FormControl>
                          <FormMessage />
                        </div>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem className="grid grid-cols-4 items-start gap-4">
                        <FormLabel className="text-right pt-2">Description</FormLabel>
                        <FormControl className="col-span-3">
                          <Textarea placeholder="Description here" className="h-24" {...field} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-4 items-start gap-4">
                    <div className="text-right space-y-1 pt-2">
                        <FormLabel>Tags</FormLabel>
                        <p className="text-xs text-muted-foreground">Custom identifiers that can be attached to one or more users.</p>
                    </div>
                    <div className="col-span-3">
                        <div className="flex gap-2">
                            <Input 
                                placeholder="Add new tag" 
                                value={tagInput}
                                onChange={(e) => setTagInput(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        e.preventDefault();
                                        handleAddTag();
                                    }
                                }}
                            />
                            <Button type="button" variant="outline" onClick={handleAddTag}>Add</Button>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-2">
                            {tags.map(tag => (
                                <Badge key={tag} variant="secondary" className="flex items-center gap-1">
                                    {tag}
                                    <button type="button" onClick={() => handleRemoveTag(tag)} className="rounded-full hover:bg-muted-foreground/20">
                                        <X className="h-3 w-3"/>
                                    </button>
                                </Badge>
                            ))}
                        </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="scheduling" className="p-6">
                <p className="text-muted-foreground text-center">Scheduling options coming soon.</p>
              </TabsContent>
            </Tabs>

            <DialogFooter className="bg-muted px-6 py-4">
              <Button type="button" variant="ghost" onClick={() => setIsOpen(false)}>CANCEL</Button>
              <Button type="submit">SAVE</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
