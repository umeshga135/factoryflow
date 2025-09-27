
import { Gql, getUserId } from "@dataconnect/workflow";
import { Accounts, Account } from "../schema/accounts";

export const listActiveAccounts = Gql.query<undefined, { accounts: Account[] }>`
  query ListActiveAccounts {
    accounts(where: { isActive: { eq: true } }) {
      id
      accountName
      accountNumber
      accountType
      createdAt
    }
  }
`;

export const getAccountById = Gql.query<
  { id: string },
  { account?: Account }
>`
  query GetAccountById($id: UUID!) {
    account(id: $id) {
      id
      accountName
      accountNumber
      accountType
      description
      isActive
      createdAt
    }
  }
`;

export const createAccount = Gql.mutation<
  {
    accountName: string;
    accountNumber: string;
    accountType: string;
  },
  { account: Account }
>`
  mutation CreateAccount(
    $accountName: String!
    $accountNumber: String!
    $accountType: String!
  ) {
    createAccount(
      account: {
        accountName: $accountName
        accountNumber: $accountNumber
        accountType: $accountType
      }
    ) {
      id
    }
  }
`;

export const updateAccount = Gql.mutation<
  {
    id: string;
    accountName?: string;
    description?: string;
  },
  { account?: { id: string } }
>`
    mutation UpdateAccount($id: UUID!, $accountName: String, $description: String) {
        updateAccount(
            id: $id,
            account: {
                accountName: $accountName,
                description: $description
            }
        ) {
            id
        }
    }
`;
