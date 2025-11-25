// src/lib/apollo.ts
import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';

const HASURA_URL = "https://hasuradepoly-production.up.railway.app/v1/graphql";
const HASURA_SECRET = "ilyassAshraf";

export const client = new ApolloClient({
  link: new HttpLink({
    uri: HASURA_URL,
    headers: {
      "x-hasura-admin-secret": HASURA_SECRET
    },
  }),
  cache: new InMemoryCache(),
});