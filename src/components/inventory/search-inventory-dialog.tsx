

'use client';

import { useState, useMemo } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Search, Loader2 } from 'lucide-react';
import type { InventoryItem, Process } from '@/lib/types';
import { searchInventoryItems } from '@/app/actions/inventory';
import { ScrollArea } from '../ui/scroll-area';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '../ui/badge';

interface SearchInventoryDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onSelect: (item: any) => void;
}

export function SearchInventoryDialog({ isOpen, setIsOpen, onSelect }: SearchInventoryDialogProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      setResults([]);
      return;
    }
    setIsLoading(true);
    try {
      const items = await searchInventoryItems(searchTerm);
      setResults(items);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Search Failed',
        description: 'Could not fetch inventory items.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelect = (item: any) => {
    onSelect(item);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Search Inventory & Processes</DialogTitle>
        </DialogHeader>
        <div className="flex gap-2">
          <Input
            placeholder="Search by ID, SKU or Name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
          <Button onClick={handleSearch} disabled={isLoading}>
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
          </Button>
        </div>
        <ScrollArea className="h-72 border rounded-md">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID / SKU</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center h-24">
                    <Loader2 className="h-6 w-6 animate-spin mx-auto text-primary" />
                  </TableCell>
                </TableRow>
              ) : results.length > 0 ? (
                results.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.sku}</TableCell>
                    <TableCell>{item.name}</TableCell>
                    <TableCell>
                        <Badge variant={item.type === 'Component' ? 'secondary' : 'outline'}>
                            {item.type}
                        </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" onClick={() => handleSelect(item)}>
                        Select
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="text-center h-24 text-muted-foreground">
                    {!isLoading && searchTerm ? (
                      <div>
                        <p>No items found.</p>
                        <Button variant="link" asChild>
                            <Link href="/inventory/components">Create New Component</Link>
                        </Button>
                        <Button variant="link" asChild>
                            <Link href="/inventory/processes">Create New Process</Link>
                        </Button>
                      </div>
                    ) : 'Enter a search term to find items.'}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}

    