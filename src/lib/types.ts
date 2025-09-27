

export type MachineStatus = "Running" | "Idle" | "Maintenance" | "Error";

export const machineTypes = ["Printing", "Vision System", "Wrapping", "Pick and Place", "Reject System", "AGV", "AS/RS", "Robot Arm"] as const;
export type MachineType = (typeof machineTypes)[number];

export interface Sensor {
  id: string;
  name: string;
  type: "Temperature" | "Pressure" | "Vibration" | "Flow" | "Power";
  value: number;
  unit: string;
  status: "Normal" | "Warning" | "Critical";
  history: { time: string; value: number }[];
}

export interface Machine {
  id: string;
  name: string;
  type: MachineType;
  status: MachineStatus;
  location: string;
  oee: {
    availability: number;
    performance: number;
    quality: number;
    overall: number;
  };
  sensors: Sensor[];
  image: string;
  hmiParameters: {
    speed: number;
    temperature: number;
    pressure: number;
  };
  plantId: string;
}

export interface Plant {
  id: string;
  name: string;
  regionId: string;
}

export interface Region {
  id: string;
  name: string;
  regionId?: string;
}

export interface Alert {
  id: string;
  machineId: string;
  machineName: string;
  message: string;
  severity: "High" | "Medium" | "Low";
  timestamp: Date;
}

export interface RawMaterial {
  id: string;
  name: string;
  cost: number;
  supplier: string;
}

export interface ProcessStep {
  id:string;
  name: string;
  duration: number; // in minutes
  cost: number;
  machine?: string;
}

export interface QualityReport {
  firstPassYield: number;
  defectRate: number;
  commonDefects: {
    type: string;
    percentage: number;
  }[];
}

export interface Recipe {
  id: string;
  name: string;
  assemblyName: string;
  processSteps: ProcessStep[];
  rawMaterials: RawMaterial[];
  qualityReport: QualityReport;
  productsOut: number;
  finishProductPrice: number;
}

export type ProductionOrderStatus = 'Planned' | 'In Progress' | 'Completed' | 'Cancelled';

export interface ProductionOrder {
  id: string;
  recipeId: string;
  recipeName: string;
  assemblyName: string;
  quantity: number;
  dueDate: Date;
  status: ProductionOrderStatus;
  creationDate: Date;
}

export type InvoiceType = 'payable' | 'receivable';
export type InvoiceStatus = 'Paid' | 'Pending' | 'Overdue';

export interface Invoice {
    id: string;
    type: InvoiceType;
    partyName: string; // Customer or Supplier name
    issueDate: Date;
    dueDate: Date;
    amount: number;
    status: InvoiceStatus;
}

export type EmployeeStatus = 'Active' | 'On Leave' | 'Terminated';

export interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  status: EmployeeStatus;
  hireDate: Date;
  salary: number;
}

export type SalesOrderStatus = 'Pending' | 'Shipped' | 'Delivered' | 'Cancelled';

export interface SalesOrder {
    id: string;
    customerName: string;
    orderDate: Date;
    status: SalesOrderStatus;
    amount: number;
    items: number;
}

export type InventoryCategory = 'Raw Material' | 'Finished Good' | 'Work in Progress';

export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category: InventoryCategory;
  quantity: number;
  location: string;
  unitCost: number;
  supplier?: string;
  lastUpdated: Date;
  imageUrl: string;
  description: string;
}

export type JobStatus = 'Planned' | 'Released' | 'In Progress' | 'On Hold' | 'Completed' | 'Cancelled';
export type JobType = 'Standard' | 'Rework' | 'Prototype';
export type JobPriority = 'Low' | 'Medium' | 'High' | 'Urgent';


export interface ProductionJob {
  id: string;
  partNumber: string;
  revision: string;
  quantity: number;
  jobProduction: number;
  inventoryQty: number;
  jobAllocation: number;
  jobStatus: JobStatus;
  jobType: JobType;
  jobPriority: JobPriority;
  currentOperation: string;
  jobCreated: Date;
  schedJobComplete: Date;
  startDate: Date;
  earliestStartDate: Date;
  jobDue: Date;
  customerName: string;
  attachments?: { name: string; url: string }[];
}

export interface Document {
    id: string;
    name: string;
    docId: string | null;
    note: string | null;
    revision: string | null;
    revisionDate: string | null;
    size: number | null;
    isFolder: boolean;
    parentId: string | null;
}

export type ComplianceStatus = 'Complete, in compliance' | 'Review In-Process' | 'Not Started';

export interface ComplianceRequirement {
    id: string;
    requirementNumber: string;
    requirement: string;
    fulfillmentNote?: string;
    lastReviewDate?: Date;
    lastReviewStatus?: ComplianceStatus;
    nextReviewDate?: Date;
    actions: number;
    isParent?: boolean;
    children?: ComplianceRequirement[];
}

export interface ControlPlanCharacteristic {
    no: string;
    product: string;
    process: string;
    specialCharClass: string;
    tolerance: string;
    technique: string;
    sampleSize: string;
    controlMethod: string;
    reactionPlan: string;
}

export interface ControlPlanLine {
    partProcessNumber: string;
    operation: string;
    machineDevice: string;
    characteristics: ControlPlanCharacteristic[];
}

export interface ControlPlan {
    header: {
        controlPlanNumber: string;
        controlPlanType: string;
        partNumber: string;
        dateOrig: string;
        dateRev: string;
        keyContact: string;
        coreTeam: string;
        customerEngineeringApprovalDate: string;
        partName: string;
        organizationPlantApprovalDate: string;
        customerQualityApprovalDate: string;
        organizationPlant: string;
        organizationCode: string;
        otherApprovalDate: string;
    };
    lines: ControlPlanLine[];
}

export interface BomItem {
  id: string;
  description: string;
  quantity?: number;
  unit?: string;
  flags?: string;
  children?: BomItem[];
}

export interface MaterialTransaction {
  id: string;
  transactionNumber: number;
  transactionDate: Date;
  transactionType: string;
  referenceType: string;
  backflush: boolean;
  warehouse: string;
  location?: string;
  lot?: string;
  workCenter?: string;
  refNumber: string;
  refLine: number;
  refRelease: number;
  reasonCode?: string;
  reasonDescription?: string;
  item: string;
  description: string;
  um: string;
  quantity: number;
  materialCost: number;
  laborCost: number;
  outsideCost: number;
  fovhdCost: number;
  transactionDescription: string;
  unitCost: number;
  totalPosted: number;
}

export type VisionBoardSymbol = {
    id: string;
    type: string;
    x: number;
    y: number;
    width: number;
    height: number;
    data: { [key: string]: any };
};
  
export type VisionBoardConnector = {
    id: string;
    from: string;
    to: string;
};

export interface Area {
    id: string;
    name: string;
}

export interface AreaWorkcenter {
    id: string;
    areaId: string;
    workcenter: string;
    workcenterCode: string;
    partNumber: string;
    jobNo: string;
    jobQty: number;
    targetPcHr: number;
    produced: number;
    target: number;
    oee: number;
    scrapPcs: number;
    goodPercent: number;
    machineDowntime: number;
    currentShift: string;
    timeLoaded: { seconds: number, nanoseconds: number } | Date;
    calcCompleteTime: { seconds: number, nanoseconds: number } | Date;
    status: string;
}


export interface WorkcenterData {
    id?: string;
    oeeDay: number;
    targetVsActual: {
        change: number;
        target: number;
        actual: number;
    };
    workcenterStatus: string;
    partsPerHour: { hour: number; produced: number; target: number }[];
    partsPerDay: { date: string; value: number; target: number }[];
    currentSetup: {
        partNumber: string;
        operation: string;
        targetRate: string;
        pcsProduced: number;
        pcsScrapped: number;
    };
    oeeDetails: {
        availability: { actual: string; target: string };
        quality: { actual: string; target: string };
        performance: { actual: string; target: string };
        avgCycleTime: { actual: string; target: string };
    };
    realtimeStatusTimeline: {
        time: number;
        downtime: number;
        slow: number;
        production: number;
        setup: number;
    }[];
}

export interface HourlyProduction {
  hour: {
    hour: number;
    plan: number;
    actual: number;
  };
  cumulative: {
    plan: number;
    actual: number;
  };
  downMins: number;
  scrap: number;
}

export interface WhiteboardData {
  jobNo: string;
  partNumber: string;
  status: string;
  hourlyProduction: HourlyProduction[];
}
