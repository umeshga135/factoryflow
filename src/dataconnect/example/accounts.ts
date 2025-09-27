
import {
  createAccount,
  getAccountById,
  listActiveAccounts,
  updateAccount,
} from "./workflow";

export const queries = {
  getAccountById,
  listActiveAccounts,
};

export const mutations = {
  createAccount,
  updateAccount,
};
