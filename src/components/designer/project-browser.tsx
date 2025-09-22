
'use client';
import React, { useState } from 'react';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Folder, File, ChevronDown, ChevronRight, Monitor } from 'lucide-react';

const TreeItem = ({ label, icon: Icon, children, defaultOpen = false }: { label: string; icon: React.ReactNode; children?: React.ReactNode; defaultOpen?: boolean }) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    const hasChildren = React.Children.count(children) > 0;

    return (
        <div>
            <div className="flex items-center gap-1 p-1 rounded-md hover:bg-muted cursor-pointer">
                {hasChildren && (
                    <Button variant="ghost" size="icon" className="h-5 w-5" onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <ChevronDown className="h-4 w-4"/> : <ChevronRight className="h-4 w-4"/>}
                    </Button>
                )}
                {!hasChildren && <div className="w-5"></div>}
                <div className="flex-shrink-0 w-4 h-4">{Icon}</div>
                <span className="text-sm truncate">{label}</span>
            </div>
            {isOpen && <div className="pl-4">{children}</div>}
        </div>
    )
}


export function ProjectBrowser() {
  return (
    <div className="p-2">
      <h3 className="text-sm font-semibold p-2">Project Browser</h3>
      <Input placeholder="Filter" className="mb-2 h-8" />
       <div className="space-y-1">
            <TreeItem label="Windows" icon={<Folder className="text-yellow-500"/>} defaultOpen>
                <TreeItem label="Root Container" icon={<Monitor />} defaultOpen>
                    <TreeItem label="Button" icon={<File className="text-blue-500" />} />
                    <TreeItem label="Numeric Label" icon={<File className="text-blue-500"/>} />
                </TreeItem>
            </TreeItem>
      </div>
    </div>
  );
}
