import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';

export const client = new ApolloClient({
  // Utilizando HttpLink explicitamente para evitar o erro 103 do Apollo no build minificado
  link: new HttpLink({
    uri: import.meta.env.VITE_WP_GRAPHQL_URL
  }),
  cache: new InMemoryCache(),
});
