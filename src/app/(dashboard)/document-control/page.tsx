
'use client';

import { useState, useRef, useMemo } from 'react';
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
import { EditDocumentDialog } from '@/components/document-control/edit-document-dialog';
import { useToast } from '@/hooks/use-toast';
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

export default function DocumentControlPage() {
  const [documents, setDocuments] = useState<Document[]>(initialDocuments);
  const [displayedDocuments, setDisplayedDocuments] = useState<Document[]>(initialDocuments);

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const { toast } = useToast();
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(
    new Set(documents.filter(d => d.isFolder).map(d => d.id))
  );

  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  // Filter states
  const [nameFilter, setNameFilter] = useState('');
  const [idFilter, setIdFilter] = useState('');
  const [noteFilter, setNoteFilter] = useState('');

  const handleSearch = () => {
    let filtered = documents.filter(doc => {
      const nameMatch = nameFilter ? doc.name?.toLowerCase().includes(nameFilter.toLowerCase()) : true;
      const idMatch = idFilter ? doc.docId?.toLowerCase().includes(idFilter.toLowerCase()) : true;
      const noteMatch = noteFilter ? doc.note?.toLowerCase().includes(noteFilter.toLowerCase()) : true;

      return nameMatch && idMatch && noteMatch;
    });

    const allIds = new Set(filtered.map(d => d.id));
    filtered.forEach(doc => {
      let parentId = doc.parentId;
      while (parentId) {
        if (!allIds.has(parentId)) {
          const parent = documents.find(d => d.id === parentId);
          if (parent) {
            filtered.push(parent);
            allIds.add(parent.id);
          }
          parentId = parent?.parentId || null;
        } else {
          parentId = null;
        }
      }
    });

    setDisplayedDocuments(filtered);
    setExpandedFolders(new Set(filtered.filter(d => d.isFolder).map(d => d.id)));
  };
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleAddDocument = (newDocument: Omit<Document, 'id' | 'isFolder' | 'parentId' | 'revision' | 'revisionDate'> & { file: File }) => {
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
    };
    const newDocs = [...documents, docToAdd];
    setDocuments(newDocs);
    setDisplayedDocuments(newDocs);
    toast({
      title: 'Document Uploaded',
      description: `"${newDocument.name}" has been successfully uploaded.`
    });
    setIsAddDialogOpen(false);
  };
  
  const handleEditDocument = (docId: string, newName: string) => {
    const newDocs = documents.map(doc => doc.id === docId ? {...doc, name: newName} : doc);
    setDocuments(newDocs);
    setDisplayedDocuments(newDocs);
    toast({
        title: "Item Renamed",
        description: `The item has been renamed to "${newName}".`
    });
    setIsEditDialogOpen(false);
  };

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

  const handleSelect = (docId: string, isSelected: boolean) => {
    setSelectedIds(prev => {
      const newSet = new Set(prev);
      const doc = displayedDocuments.find(d => d.id === docId);
      if (!doc) return newSet;

      const allChildren: string[] = [];
      const getChildren = (id: string) => {
        const children = displayedDocuments.filter(d => d.parentId === id);
        children.forEach(c => {
          allChildren.push(c.id);
          if (c.isFolder) getChildren(c.id);
        });
      };
      if (doc.isFolder) getChildren(docId);

      if (isSelected) {
        newSet.add(docId);
        allChildren.forEach(childId => newSet.add(childId));
      } else {
        newSet.delete(docId);
        allChildren.forEach(childId => newSet.delete(childId));
      }
      return newSet;
    });
  };

  const handleSelectAll = (isSelected: boolean) => {
    if (isSelected) {
      setSelectedIds(new Set(displayedDocuments.map(d => d.id)));
    } else {
      setSelectedIds(new Set());
    }
  };

  const isAllSelected = useMemo(() => {
    if (displayedDocuments.length === 0) return false;
    return displayedDocuments.every(d => selectedIds.has(d.id));
  }, [selectedIds, displayedDocuments]);

  const handleDelete = () => {
    if (selectedIds.size === 0) return;

    let toDelete = new Set(selectedIds);
    let allDocs = [...documents];

    // Cascade delete for folders
    selectedIds.forEach(id => {
      const doc = documents.find(d => d.id === id);
      if (doc && doc.isFolder) {
        const getChildrenRecursive = (pid: string) => {
          documents.forEach(d => {
            if (d.parentId === pid) {
              toDelete.add(d.id);
              if (d.isFolder) {
                getChildrenRecursive(d.id);
              }
            }
          });
        };
        getChildrenRecursive(id);
      }
    });

    const newDocs = allDocs.filter(doc => !toDelete.has(doc.id));
    setDocuments(newDocs);
    setDisplayedDocuments(newDocs);
    setSelectedIds(new Set());
    toast({
      title: "Items Deleted",
      description: `${toDelete.size} items have been deleted.`
    });
  };

  const handleDownload = () => {
    selectedIds.forEach(id => {
      const doc = documents.find(d => d.id === id);
      if (doc && !doc.isFolder && doc.url) {
        const link = document.createElement('a');
        link.href = doc.url;
        link.download = doc.name || 'download';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    });
  };

  const getSelectedDocument = () => {
    if (selectedIds.size !== 1) return null;
    const selectedId = Array.from(selectedIds)[0];
    return documents.find(d => d.id === selectedId) || null;
  }

  const renderRows = (parentId: string | null = null, level = 0): JSX.Element[] => {
    return displayedDocuments
      .filter(doc => doc.parentId === parentId)
      .flatMap(doc => {
        const isExpanded = expandedFolders.has(doc.id);
        const hasChildren = displayedDocuments.some(child => child.parentId === doc.id);
        const isSelected = selectedIds.has(doc.id);

        const row = (
          <TableRow key={doc.id} data-state={isSelected ? "selected" : ""}>
            <TableCell>
              <Checkbox
                checked={isSelected}
                onCheckedChange={(checked) => handleSelect(doc.id, !!checked)}
              />
            </TableCell>
            <TableCell style={{ paddingLeft: `${level * 20 + 16}px` }}>
              <div className="flex items-center gap-2">
                {doc.isFolder ? (
                  <button onClick={() => toggleFolder(doc.id)} className="flex items-center gap-2">
                    {hasChildren ? (
                      isExpanded ? <MinusSquare className="h-4 w-4" /> : <PlusSquare className="h-4 w-4" />
                    ) : (
                      <div className="w-4"></div>
                    )}
                    <Folder className="h-5 w-5 text-muted-foreground" />
                    <span className="font-medium">{doc.name}</span>
                  </button>
                ) : (
                  <>
                    <div className="w-4 ml-1 mr-1"></div>
                    <FileIcon className="h-5 w-5 text-muted-foreground" />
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
      <EditDocumentDialog
        isOpen={isEditDialogOpen}
        setIsOpen={setIsEditDialogOpen}
        onSave={handleEditDocument}
        document={getSelectedDocument()}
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
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="default">Default</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Document Name</label>
              <Input placeholder="Document name..." value={nameFilter} onChange={e => setNameFilter(e.target.value)} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Doc ID</label>
              <Input placeholder="Document ID..." value={idFilter} onChange={e => setIdFilter(e.target.value)} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Type</label>
              <Select>
                <SelectTrigger><SelectValue placeholder="No Value Selected" /></SelectTrigger>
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
                <Button onClick={handleSearch}>Search</Button>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Status</label>
              <Select defaultValue="active">
                <SelectTrigger><SelectValue /></SelectTrigger>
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
              <Input placeholder="Note..." value={noteFilter} onChange={e => setNoteFilter(e.target.value)} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Group</label>
              <div className="flex items-center">
                <Input placeholder="Group name..." />
                <Button variant="outline" className="ml-2"><Search className="h-4 w-4" /></Button>
              </div>
            </div>
          </div>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2 border-b pb-2">
            <Button variant="ghost" size="sm"><ChevronUp className="h-4 w-4 mr-2" />Up</Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm">Add<ChevronDown className="h-4 w-4 ml-2" /></Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setIsAddDialogOpen(true)}><FileUp className="mr-2" />New Document</DropdownMenuItem>
                <DropdownMenuItem><FolderPlus className="mr-2" />New Folder</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button variant="ghost" size="sm" onClick={() => setIsEditDialogOpen(true)} disabled={selectedIds.size !== 1}><Pencil className="h-4 w-4 mr-2" />Edit</Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive" disabled={selectedIds.size === 0}><Trash2 className="h-4 w-4 mr-2" />Delete</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently delete the selected {selectedIds.size} item(s). This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>

            <Button variant="ghost" size="sm">Properties</Button>
            <Button variant="ghost" size="sm" onClick={handleDownload} disabled={selectedIds.size === 0}><FileDown className="h-4 w-4 mr-2" />Download</Button>
            <Button variant="ghost" size="sm"><Mail className="h-4 w-4 mr-2" />Email</Button>
            <Button variant="ghost" size="sm"><History className="h-4 w-4 mr-2" />Revision History</Button>
            <Button variant="ghost" size="sm"><ListTree className="h-4 w-4 mr-2" />Distribution Log</Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm">Pending Revision<ChevronDown className="h-4 w-4 ml-2" /></Button>
              </DropdownMenuTrigger>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm">Admin<ChevronDown className="h-4 w-4 ml-2" /></Button>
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
                <TableHead className="w-[50px]">
                  <Checkbox
                    checked={isAllSelected}
                    onCheckedChange={handleSelectAll}
                  />
                </TableHead>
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
