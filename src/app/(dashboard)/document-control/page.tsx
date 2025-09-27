
'use client';

import { useState, useRef } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Folder,
  Search,
  ChevronUp,
  ChevronDown,
  FileDown,
  Trash2,
  Pencil,
  Mail,
  History,
  ListTree,
  File as FileIcon,
  PlusSquare,
  MinusSquare,
  FileUp,
  FolderPlus,
} from 'lucide-react';
import { documents as initialDocuments, type Document } from '@/lib/document-data';
import { AddDocumentDialog } from '@/components/document-control/add-document-dialog';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

export default function DocumentControlPage() {
  const [documents, setDocuments] = useState<Document[]>(initialDocuments);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const { toast } = useToast();
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(
    new Set(documents.filter(d => d.isFolder).map(d => d.id))
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAddDocument = (newDocument: Omit<Document, 'id' | 'isFolder' | 'parentId' | 'revision' | 'revisionDate'> & {file: File}) => {
    const docToAdd: Document = {
      id: `doc-${Date.now()}`,
      name: newDocument.name,
      docId: newDocument.docId,
      note: newDocument.note,
      revision: '1',
      revisionDate: new Date().toLocaleDateString(),
      size: Math.round(newDocument.file.size / 1024),
      isFolder: false,
      parentId: newDocument.folderId,
      url: URL.createObjectURL(newDocument.file),
    }
    setDocuments(prev => [...prev, docToAdd]);
    toast({
        title: 'Document Uploaded',
        description: `"${newDocument.name}" has been successfully uploaded.`
    })
    setIsAddDialogOpen(false);
  }

  const toggleFolder = (folderId: string) => {
    setExpandedFolders(prev => {
      const newSet = new Set(prev);
      if (newSet.has(folderId)) {
        newSet.delete(folderId);
      } else {
        newSet.add(folderId);
      }
      return newSet;
    });
  };

  const renderRows = (parentId: string | null = null, level = 0) => {
    return documents
      .filter(doc => doc.parentId === parentId)
      .flatMap(doc => {
        const isExpanded = expandedFolders.has(doc.id);
        const hasChildren = documents.some(child => child.parentId === doc.id);

        const row = (
          <TableRow key={doc.id}>
            <TableCell><Checkbox /></TableCell>
            <TableCell style={{ paddingLeft: `${level * 20 + 16}px` }}>
              <div className="flex items-center gap-2">
                {doc.isFolder ? (
                  <button onClick={() => toggleFolder(doc.id)} className="flex items-center gap-2">
                    {hasChildren ? (
                      isExpanded ? <MinusSquare className="h-4 w-4" /> : <PlusSquare className="h-4 w-4" />
                    ) : (
                      <div className="w-4"></div>
                    )}
                    <Folder className="h-5 w-5 text-muted-foreground"/>
                    <span className="font-medium">{doc.name}</span>
                  </button>
                ) : (
                  <>
                    <div className="w-4"></div>
                    <FileIcon className="h-5 w-5 text-muted-foreground"/>
                    {doc.url ? (
                      <a href={doc.url} target="_blank" rel="noopener noreferrer" download={doc.name} className="text-primary hover:underline">
                        {doc.name}
                      </a>
                    ) : (
                      <span>{doc.name}</span>
                    )}
                  </>
                )}
              </div>
            </TableCell>
            <TableCell>{doc.docId}</TableCell>
            <TableCell>{doc.note}</TableCell>
            <TableCell>{doc.revision}</TableCell>
            <TableCell>{doc.revisionDate}</TableCell>
            <TableCell>{doc.size}</TableCell>
          </TableRow>
        );

        const children = doc.isFolder && isExpanded ? renderRows(doc.id, level + 1) : [];
        return [row, ...children];
      });
  };


  return (
    <div className="space-y-4">
        <AddDocumentDialog
            isOpen={isAddDialogOpen}
            setIsOpen={setIsAddDialogOpen}
            onSave={handleAddDocument}
            folders={documents.filter(d => d.isFolder)}
        />
      <div>
        <h1 className="text-2xl font-bold">Document Control System (DCS)</h1>
        <p className="text-muted-foreground">
          Manage, track, and control all company documents and standard operating procedures.
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            <div className="space-y-2">
                <label className="text-sm font-medium">View</label>
                <Select defaultValue="default">
                    <SelectTrigger><SelectValue/></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="default">Default</SelectItem>
                    </SelectContent>
                </Select>
            </div>
             <div className="space-y-2">
                <label className="text-sm font-medium">Document Name</label>
                <Input placeholder="Document name..." />
            </div>
             <div className="space-y-2">
                <label className="text-sm font-medium">Doc ID</label>
                <Input placeholder="Document ID..." />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-medium">Type</label>
                <Select>
                    <SelectTrigger><SelectValue placeholder="No Value Selected"/></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="sop">Standard Operating Procedure</SelectItem>
                        <SelectItem value="spec">Specification</SelectItem>
                        <SelectItem value="manual">Manual</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2 col-span-2 flex items-end justify-between">
                <div className="flex items-center space-x-2">
                    <Checkbox id="hide-references" />
                    <label htmlFor="hide-references" className="text-sm font-medium leading-none">Hide References</label>
                </div>
                <div className="flex items-center gap-2">
                     <Button variant="link" className="p-0 h-auto">Hide Filters</Button>
                     <Button variant="link" className="p-0 h-auto">Save As Default</Button>
                     <Button>Search</Button>
                </div>
            </div>
             <div className="space-y-2">
                <label className="text-sm font-medium">Status</label>
                <Select defaultValue="active">
                    <SelectTrigger><SelectValue/></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="archived">Archived</SelectItem>
                    </SelectContent>
                </Select>
            </div>
             <div className="space-y-2">
                <label className="text-sm font-medium">Owner, Approver, Champion</label>
                <Input placeholder="Name..." />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-medium">Note</label>
                <Input placeholder="Note..." />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-medium">Group</label>
                <div className="flex items-center">
                    <Input placeholder="Group name..." />
                    <Button variant="outline" className="ml-2"><Search className="h-4 w-4"/></Button>
                </div>
            </div>
          </div>
        </CardHeader>
      </Card>
      
      <Card>
        <CardHeader>
            <div className="flex items-center gap-2 border-b pb-2">
                <Button variant="ghost" size="sm"><ChevronUp className="h-4 w-4 mr-2"/>Up</Button>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">Add<ChevronDown className="h-4 w-4 ml-2"/></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => setIsAddDialogOpen(true)}><FileUp className="mr-2"/>New Document</DropdownMenuItem>
                    <DropdownMenuItem><FolderPlus className="mr-2"/>New Folder</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
                <Button variant="ghost" size="sm"><Pencil className="h-4 w-4 mr-2"/>Edit</Button>
                <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive"><Trash2 className="h-4 w-4 mr-2"/>Delete</Button>
                <Button variant="ghost" size="sm">Properties</Button>
                <Button variant="ghost" size="sm"><FileDown className="h-4 w-4 mr-2"/>Download</Button>
                <Button variant="ghost" size="sm"><Mail className="h-4 w-4 mr-2"/>Email</Button>
                <Button variant="ghost" size="sm"><History className="h-4 w-4 mr-2"/>Revision History</Button>
                <Button variant="ghost" size="sm"><ListTree className="h-4 w-4 mr-2"/>Distribution Log</Button>
                 <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">Pending Revision<ChevronDown className="h-4 w-4 ml-2"/></Button>
                    </DropdownMenuTrigger>
                </DropdownMenu>
                 <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">Admin<ChevronDown className="h-4 w-4 ml-2"/></Button>
                    </DropdownMenuTrigger>
                </DropdownMenu>
            </div>
             <div className="pt-2">
                <p className="text-sm text-muted-foreground">Documents</p>
             </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px]"><Checkbox /></TableHead>
                <TableHead>Document Name</TableHead>
                <TableHead>Doc ID</TableHead>
                <TableHead>Note</TableHead>
                <TableHead>Rev</TableHead>
                <TableHead>Rev Date</TableHead>
                <TableHead>Size (KB)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {renderRows()}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
