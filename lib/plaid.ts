import { Configuration, PlaidApi, PlaidEnvironments } from "plaid/legacy";

const clientId = process.env.PLAID_CLIENT_ID;
const secret = process.env.PLAID_SECRET;

if (!clientId || !secret) {
  throw new Error("Set PLAID_CLIENT_ID and PLAID_SECRET");
}

const configuration = new Configuration({
  basePath: PlaidEnvironments.sandbox,
  baseOptions: {
    headers: {
      "PLAID-CLIENT-ID": clientId,
      "PLAID-SECRET": secret,
    },
  },
});

export const pliadClient = new PlaidApi(configuration);
