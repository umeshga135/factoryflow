import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface Account_Key {
  id: UUIDString;
  __typename?: 'Account_Key';
}

export interface AccountsPayableCheck_Key {
  id: UUIDString;
  __typename?: 'AccountsPayableCheck_Key';
}

export interface AccountsPayableInvoice_Key {
  id: UUIDString;
  __typename?: 'AccountsPayableInvoice_Key';
}

export interface AccountsReceivableInvoice_Key {
  id: UUIDString;
  __typename?: 'AccountsReceivableInvoice_Key';
}

export interface AccountsReceivablePayment_Key {
  id: UUIDString;
  __typename?: 'AccountsReceivablePayment_Key';
}

export interface BOMComponent_Key {
  id: UUIDString;
  __typename?: 'BOMComponent_Key';
}

export interface BankCheck_Key {
  id: UUIDString;
  __typename?: 'BankCheck_Key';
}

export interface BankDeposit_Key {
  id: UUIDString;
  __typename?: 'BankDeposit_Key';
}

export interface BankTransaction_Key {
  id: UUIDString;
  __typename?: 'BankTransaction_Key';
}

export interface Bank_Key {
  id: UUIDString;
  __typename?: 'Bank_Key';
}

export interface BillOfMaterials_Key {
  id: UUIDString;
  __typename?: 'BillOfMaterials_Key';
}

export interface BondholderTransaction_Key {
  id: UUIDString;
  __typename?: 'BondholderTransaction_Key';
}

export interface Bondholder_Key {
  id: UUIDString;
  __typename?: 'Bondholder_Key';
}

export interface Budget_Key {
  id: UUIDString;
  __typename?: 'Budget_Key';
}

export interface ChartOfAccounts_Key {
  id: UUIDString;
  __typename?: 'ChartOfAccounts_Key';
}

export interface Contact_Key {
  id: UUIDString;
  __typename?: 'Contact_Key';
}

export interface CostingRecord_Key {
  id: UUIDString;
  __typename?: 'CostingRecord_Key';
}

export interface CreateAccountData {
  account: Account_Key;
}

export interface CreateAccountVariables {
  accountName: string;
  accountNumber: string;
  accountType: string;
}

export interface Currency_Key {
  id: UUIDString;
  __typename?: 'Currency_Key';
}

export interface Customer_Key {
  id: UUIDString;
  __typename?: 'Customer_Key';
}

export interface Department_Key {
  id: UUIDString;
  __typename?: 'Department_Key';
}

export interface EmployeeCheck_Key {
  id: UUIDString;
  __typename?: 'EmployeeCheck_Key';
}

export interface EmployeeTransaction_Key {
  id: UUIDString;
  __typename?: 'EmployeeTransaction_Key';
}

export interface Employee_Key {
  id: UUIDString;
  __typename?: 'Employee_Key';
}

export interface FixedAssetTransaction_Key {
  id: UUIDString;
  __typename?: 'FixedAssetTransaction_Key';
}

export interface FixedAsset_Key {
  id: UUIDString;
  __typename?: 'FixedAsset_Key';
}

export interface GeneralLedgerAccountBalance_Key {
  id: UUIDString;
  __typename?: 'GeneralLedgerAccountBalance_Key';
}

export interface GeneralLedgerBudget_Key {
  id: UUIDString;
  __typename?: 'GeneralLedgerBudget_Key';
}

export interface GeneralLedgerReport_Key {
  id: UUIDString;
  __typename?: 'GeneralLedgerReport_Key';
}

export interface GeneralLedgerTransaction_Key {
  id: UUIDString;
  __typename?: 'GeneralLedgerTransaction_Key';
}

export interface GetAccountByIdData {
  account?: {
    id: UUIDString;
    accountName: string;
    accountNumber: string;
    accountType: string;
    createdAt: TimestampString;
    description?: string | null;
    isActive?: boolean | null;
  } & Account_Key;
}

export interface GetAccountByIdVariables {
  id: UUIDString;
}

export interface HRBenefit_Key {
  id: UUIDString;
  __typename?: 'HRBenefit_Key';
}

export interface HRDeduction_Key {
  id: UUIDString;
  __typename?: 'HRDeduction_Key';
}

export interface HRHiring_Key {
  id: UUIDString;
  __typename?: 'HRHiring_Key';
}

export interface HRPlannedDaysOff_Key {
  id: UUIDString;
  __typename?: 'HRPlannedDaysOff_Key';
}

export interface HRQualification_Key {
  id: UUIDString;
  __typename?: 'HRQualification_Key';
}

export interface HRReview_Key {
  id: UUIDString;
  __typename?: 'HRReview_Key';
}

export interface InventoryItem_Key {
  id: UUIDString;
  __typename?: 'InventoryItem_Key';
}

export interface ItemAnalysis_Key {
  id: UUIDString;
  __typename?: 'ItemAnalysis_Key';
}

export interface ItemTransaction_Key {
  id: UUIDString;
  __typename?: 'ItemTransaction_Key';
}

export interface Item_Key {
  id: UUIDString;
  __typename?: 'Item_Key';
}

export interface JobTransaction_Key {
  id: UUIDString;
  __typename?: 'JobTransaction_Key';
}

export interface Job_Key {
  id: UUIDString;
  __typename?: 'Job_Key';
}

export interface ListActiveAccountsData {
  accounts: ({
    id: UUIDString;
    accountName: string;
    accountNumber: string;
    accountType: string;
    createdAt: TimestampString;
  } & Account_Key)[];
}

export interface Location_Key {
  id: UUIDString;
  __typename?: 'Location_Key';
}

export interface MRPRun_Key {
  id: UUIDString;
  __typename?: 'MRPRun_Key';
}

export interface MachineDataPoint_Key {
  id: UUIDString;
  __typename?: 'MachineDataPoint_Key';
}

export interface Machine_Key {
  id: UUIDString;
  __typename?: 'Machine_Key';
}

export interface Maintenance_Key {
  id: UUIDString;
  __typename?: 'Maintenance_Key';
}

export interface MasterProductionSchedule_Key {
  id: UUIDString;
  __typename?: 'MasterProductionSchedule_Key';
}

export interface MaterialRequirements_Key {
  id: UUIDString;
  __typename?: 'MaterialRequirements_Key';
}

export interface Opportunity_Key {
  id: UUIDString;
  __typename?: 'Opportunity_Key';
}

export interface PayPeriod_Key {
  id: UUIDString;
  __typename?: 'PayPeriod_Key';
}

export interface PlanningSchedule_Key {
  id: UUIDString;
  __typename?: 'PlanningSchedule_Key';
}

export interface PlanningTask_Key {
  id: UUIDString;
  __typename?: 'PlanningTask_Key';
}

export interface Procedure_Key {
  id: UUIDString;
  __typename?: 'Procedure_Key';
}

export interface Product_Key {
  id: UUIDString;
  __typename?: 'Product_Key';
}

export interface ProductionSchedule_Key {
  id: UUIDString;
  __typename?: 'ProductionSchedule_Key';
}

export interface PurchaseOrder_Key {
  id: UUIDString;
  __typename?: 'PurchaseOrder_Key';
}

export interface QualityControlRecord_Key {
  id: UUIDString;
  __typename?: 'QualityControlRecord_Key';
}

export interface QuotationLineItem_Key {
  id: UUIDString;
  __typename?: 'QuotationLineItem_Key';
}

export interface Quotation_Key {
  id: UUIDString;
  __typename?: 'Quotation_Key';
}

export interface RecipeIngredient_Key {
  id: UUIDString;
  __typename?: 'RecipeIngredient_Key';
}

export interface Recipe_Key {
  id: UUIDString;
  __typename?: 'Recipe_Key';
}

export interface Resource_Key {
  id: UUIDString;
  __typename?: 'Resource_Key';
}

export interface SalesAnalysis_Key {
  id: UUIDString;
  __typename?: 'SalesAnalysis_Key';
}

export interface SalesCompensation_Key {
  id: UUIDString;
  __typename?: 'SalesCompensation_Key';
}

export interface SalesOrderItem_Key {
  id: UUIDString;
  __typename?: 'SalesOrderItem_Key';
}

export interface SalesOrder_Key {
  id: UUIDString;
  __typename?: 'SalesOrder_Key';
}

export interface SalesRepresentative_Key {
  id: UUIDString;
  __typename?: 'SalesRepresentative_Key';
}

export interface ServiceContract_Key {
  id: UUIDString;
  __typename?: 'ServiceContract_Key';
}

export interface ShareholderTransaction_Key {
  id: UUIDString;
  __typename?: 'ShareholderTransaction_Key';
}

export interface Shareholder_Key {
  id: UUIDString;
  __typename?: 'Shareholder_Key';
}

export interface Supplier_Key {
  id: UUIDString;
  __typename?: 'Supplier_Key';
}

export interface Time_Key {
  id: UUIDString;
  __typename?: 'Time_Key';
}

export interface Unit_Key {
  id: UUIDString;
  __typename?: 'Unit_Key';
}

export interface UpdateAccountData {
  account?: Account_Key | null;
}

export interface UpdateAccountVariables {
  id: UUIDString;
  accountName?: string | null;
  description?: string | null;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

export interface WorkCenter_Key {
  id: UUIDString;
  __typename?: 'WorkCenter_Key';
}

export interface WorkOrder_Key {
  id: UUIDString;
  __typename?: 'WorkOrder_Key';
}

export interface Workstation_Key {
  id: UUIDString;
  __typename?: 'Workstation_Key';
}

interface CreateAccountRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateAccountVariables): MutationRef<CreateAccountData, CreateAccountVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateAccountVariables): MutationRef<CreateAccountData, CreateAccountVariables>;
  operationName: string;
}
export const createAccountRef: CreateAccountRef;

export function createAccount(vars: CreateAccountVariables): MutationPromise<CreateAccountData, CreateAccountVariables>;
export function createAccount(dc: DataConnect, vars: CreateAccountVariables): MutationPromise<CreateAccountData, CreateAccountVariables>;

interface ListActiveAccountsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListActiveAccountsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListActiveAccountsData, undefined>;
  operationName: string;
}
export const listActiveAccountsRef: ListActiveAccountsRef;

export function listActiveAccounts(): QueryPromise<ListActiveAccountsData, undefined>;
export function listActiveAccounts(dc: DataConnect): QueryPromise<ListActiveAccountsData, undefined>;

interface UpdateAccountRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateAccountVariables): MutationRef<UpdateAccountData, UpdateAccountVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateAccountVariables): MutationRef<UpdateAccountData, UpdateAccountVariables>;
  operationName: string;
}
export const updateAccountRef: UpdateAccountRef;

export function updateAccount(vars: UpdateAccountVariables): MutationPromise<UpdateAccountData, UpdateAccountVariables>;
export function updateAccount(dc: DataConnect, vars: UpdateAccountVariables): MutationPromise<UpdateAccountData, UpdateAccountVariables>;

interface GetAccountByIdRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetAccountByIdVariables): QueryRef<GetAccountByIdData, GetAccountByIdVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetAccountByIdVariables): QueryRef<GetAccountByIdData, GetAccountByIdVariables>;
  operationName: string;
}
export const getAccountByIdRef: GetAccountByIdRef;

export function getAccountById(vars: GetAccountByIdVariables): QueryPromise<GetAccountByIdData, GetAccountByIdVariables>;
export function getAccountById(dc: DataConnect, vars: GetAccountByIdVariables): QueryPromise<GetAccountByIdData, GetAccountByIdVariables>;

