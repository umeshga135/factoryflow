
'use client';

import { useState } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Filter } from 'lucide-react';

export interface FiltersState {
    sku: string;
    name: string;
    category: string;
    status: string;
    warehouse: string;
    location: string;
    manufacturer: string;
    manufacturerPartNumber: string;
}

interface ComponentFiltersProps {
    onSearch: (filters: FiltersState) => void;
}

export function ComponentFilters({ onSearch }: ComponentFiltersProps) {
    const [filters, setFilters] = useState<FiltersState>({
        sku: '',
        name: '',
        category: 'all',
        status: 'all',
        warehouse: '',
        location: '',
        manufacturer: '',
        manufacturerPartNumber: ''
    });

    const handleFilterChange = (filterName: keyof FiltersState, value: string) => {
        setFilters(prev => ({ ...prev, [filterName]: value }));
    };
  
    const clearFilters = () => {
        const clearedFilters = {
            sku: '',
            name: '',
            category: 'all',
            status: 'all',
            warehouse: '',
            location: '',
            manufacturer: '',
            manufacturerPartNumber: ''
        };
        setFilters(clearedFilters);
        onSearch(clearedFilters);
    }
    
    const handleSearch = () => {
        onSearch(filters);
    }

    const FilterInput = ({ name, label }: { name: keyof FiltersState, label: string }) => (
        <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor={name}>{label}</Label>
            <Input id={name} value={filters[name]} onChange={(e) => handleFilterChange(name, e.target.value)} />
        </div>
    );

    return (
        <Accordion type="single" collapsible>
            <AccordionItem value="item-1">
                <AccordionTrigger>
                    <div className="flex items-center gap-2">
                        <Filter className="h-4 w-4" />
                        <span>Filters</span>
                    </div>
                </AccordionTrigger>
                <AccordionContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 border rounded-md">
                        <FilterInput name="sku" label="SKU" />
                        <FilterInput name="name" label="Item Name" />
                        <div className="grid w-full max-w-sm items-center gap-1.5">
                            <Label htmlFor="category">Category</Label>
                            <Select value={filters.category} onValueChange={(value) => handleFilterChange('category', value)}>
                                <SelectTrigger id="category"><SelectValue placeholder="All" /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All</SelectItem>
                                    <SelectItem value="Raw Material">Raw Material</SelectItem>
                                    <SelectItem value="Finished Good">Finished Good</SelectItem>
                                    <SelectItem value="Work in Progress">Work in Progress</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid w-full max-w-sm items-center gap-1.5">
                            <Label htmlFor="status">Status</Label>
                            <Select value={filters.status} onValueChange={(value) => handleFilterChange('status', value)}>
                                <SelectTrigger id="status"><SelectValue placeholder="All" /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All</SelectItem>
                                    <SelectItem value="Active">Active</SelectItem>
                                    <SelectItem value="Obsolete">Obsolete</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <FilterInput name="warehouse" label="Warehouse" />
                        <FilterInput name="location" label="Location" />
                        <FilterInput name="manufacturer" label="Manufacturer" />
                        <FilterInput name="manufacturerPartNumber" label="Mfr. Part #" />
                        <div className="col-span-full flex justify-end gap-2">
                            <Button variant="link" onClick={clearFilters}>Clear Filters</Button>
                            <Button onClick={handleSearch}>Search</Button>
                        </div>
                    </div>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    )
}
