const { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'default',
  service: 'studio-9928651282-ef8ea-service',
  location: 'us-east4'
};
exports.connectorConfig = connectorConfig;

const createAccountRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateAccount', inputVars);
}
createAccountRef.operationName = 'CreateAccount';
exports.createAccountRef = createAccountRef;

exports.createAccount = function createAccount(dcOrVars, vars) {
  return executeMutation(createAccountRef(dcOrVars, vars));
};

const listActiveAccountsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListActiveAccounts');
}
listActiveAccountsRef.operationName = 'ListActiveAccounts';
exports.listActiveAccountsRef = listActiveAccountsRef;

exports.listActiveAccounts = function listActiveAccounts(dc) {
  return executeQuery(listActiveAccountsRef(dc));
};

const updateAccountRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateAccount', inputVars);
}
updateAccountRef.operationName = 'UpdateAccount';
exports.updateAccountRef = updateAccountRef;

exports.updateAccount = function updateAccount(dcOrVars, vars) {
  return executeMutation(updateAccountRef(dcOrVars, vars));
};

const getAccountByIdRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetAccountById', inputVars);
}
getAccountByIdRef.operationName = 'GetAccountById';
exports.getAccountByIdRef = getAccountByIdRef;

exports.getAccountById = function getAccountById(dcOrVars, vars) {
  return executeQuery(getAccountByIdRef(dcOrVars, vars));
};
