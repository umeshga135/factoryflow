
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusSquare, MinusSquare } from 'lucide-react';
import { bomData } from '@/lib/bom-data';
import type { BomItem } from '@/lib/types';

const BomRow = ({ item, level = 0, onToggle, isExpanded }: { item: BomItem, level: number, onToggle: (id: string) => void, isExpanded: (id: string) => boolean }) => {
  const hasChildren = item.children && item.children.length > 0;
  const expanded = isExpanded(item.id);

  return (
    <div>
      <div className={`flex items-center hover:bg-muted/50 ${item.id === 'ele-con-122' ? 'bg-blue-100' : ''}`}>
        <div style={{ paddingLeft: `${level * 20}px` }} className="flex items-center flex-1">
          {hasChildren ? (
            <Button variant="ghost" size="icon" className="h-6 w-6 mr-1" onClick={() => onToggle(item.id)}>
              {expanded ? <MinusSquare className="h-4 w-4" /> : <PlusSquare className="h-4 w-4" />}
            </Button>
          ) : (
            <div className="w-7 mr-1"></div>
          )}
          <span className="font-mono text-sm whitespace-pre">
            {item.id}, {item.description}{item.quantity ? `, ${item.quantity.toFixed(8)}` : ''}{item.unit ? `, ${item.unit}`: ''}{item.flags ? `, ${item.flags}`: ''}
          </span>
        </div>
      </div>
      {expanded && hasChildren && (
        <div>
          {item.children?.map(child => (
            <BomRow key={child.id} item={child} level={level + 1} onToggle={onToggle} isExpanded={isExpanded} />
          ))}
        </div>
      )}
    </div>
  );
};

export function ItemMasterBomTab() {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set(['root', 'ele-act-01', 'ele-act-01a', 'ele-act-01-blank']));

  const handleToggle = (id: string) => {
    setExpandedIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const isExpanded = (id: string) => expandedIds.has(id);

  return (
    <Card>
      <CardHeader>
        <CardTitle>BOM View</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="border rounded-md p-2">
           <BomRow item={bomData} level={0} onToggle={handleToggle} isExpanded={isExpanded} />
        </div>
      </CardContent>
    </Card>
  );
}
