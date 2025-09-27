
import type { Document } from './types';

export const documents: Document[] = [
    { id: 'doc-1', name: 'Accounting-Finance', docId: null, note: null, revision: null, revisionDate: null, size: null, isFolder: true, parentId: null },
    { id: 'doc-1-1', name: 'Q1 Financial Report.pdf', docId: 'FIN-001', note: 'Q1 earnings report', revision: '2', revisionDate: '2024-04-15', size: 1200, isFolder: false, parentId: 'doc-1' },
    { id: 'doc-1-2', name: 'Expense Reimbursement Policy.docx', docId: 'FIN-002', note: 'Updated travel expense policy', revision: '3', revisionDate: '2024-05-20', size: 256, isFolder: false, parentId: 'doc-1' },
    { id: 'doc-2', name: 'Engineering', docId: null, note: null, revision: null, revisionDate: null, size: null, isFolder: true, parentId: null },
    { id: 'doc-2-1', name: 'CAD Drawing Standards.pdf', docId: 'ENG-001', note: 'Standards for all 2D and 3D CAD files', revision: '5', revisionDate: '2024-01-10', size: 3400, isFolder: false, parentId: 'doc-2' },
    { id: 'doc-2-2', name: 'Material Spec Sheet - Aluminum 6061.xlsx', docId: 'ENG-002', note: 'Technical specs for Aluminum 6061', revision: '1', revisionDate: '2023-11-02', size: 850, isFolder: false, parentId: 'doc-2' },
    { id: 'doc-3', name: 'Facilities-Maintenance', docId: null, note: null, revision: null, revisionDate: null, size: null, isFolder: true, parentId: null },
    { id: 'doc-4', name: 'HR', docId: null, note: null, revision: null, revisionDate: null, size: null, isFolder: true, parentId: null },
    { id: 'doc-4-1', name: 'Employee Handbook.pdf', docId: 'HR-001', note: 'Company-wide employee handbook for 2024', revision: '1', revisionDate: '2024-01-01', size: 2100, isFolder: false, parentId: 'doc-4' },
    { id: 'doc-5', name: 'Operations', docId: null, note: null, revision: null, revisionDate: null, size: null, isFolder: true, parentId: null },
    { id: 'doc-6', name: 'Product Development', docId: null, note: null, revision: null, revisionDate: null, size: null, isFolder: true, parentId: null },
    { id: 'doc-7', name: 'Program Management', docId: null, note: null, revision: null, revisionDate: null, size: null, isFolder: true, parentId: null },
    { id: 'doc-8', name: 'Purchasing', docId: null, note: null, revision: null, revisionDate: null, size: null, isFolder: true, parentId: null },
    { id: 'doc-9', name: 'Quality', docId: null, note: null, revision: null, revisionDate: null, size: null, isFolder: true, parentId: null },
    { id: 'doc-10', name: 'Safety', docId: null, note: null, revision: null, revisionDate: null, size: null, isFolder: true, parentId: null },
    { id: 'doc-11', name: 'Supply Chain', docId: null, note: null, revision: null, revisionDate: null, size: null, isFolder: true, parentId: null },
];
