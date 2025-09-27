
import {
  createAccount,
  getAccountById,
  listActiveAccounts,
  updateAccount,
} from "@dataconnect/workflow";

export const queries = {
  getAccountById,
  listActiveAccounts,
};

export const mutations = {
  createAccount,
  updateAccount,
};
