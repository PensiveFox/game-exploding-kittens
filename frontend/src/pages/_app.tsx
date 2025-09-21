import type { AppProps } from 'next/app';
import { ThemeProvider } from 'styled-components';
import { theme } from '../ui/Theme';
import GlobalStyle from '../ui/globalStyle';
import { ApolloProvider } from '@apollo/client';
import client from '../apolloClient';
import RequireAuth from '../components/RequireAuth';

import type { NextPage } from 'next';

// Тип для страниц с опциональным requiresAuth
export type NextPageWithAuth<P = Record<string, unknown>, IP = P> = NextPage<P, IP> & {
  requiresAuth?: boolean;
};

interface AppPropsWithAuth extends AppProps {
  Component: NextPageWithAuth;
}

import { useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

export default function MyApp({ Component, pageProps }: AppPropsWithAuth) {
  // Генерация guest-токена при первом заходе
  useEffect(() => {
    if (typeof window !== 'undefined' && !localStorage.getItem('token')) {
      const guestToken = 'guest-' + uuidv4();
      localStorage.setItem('token', guestToken);
    }
  }, []);

  const isProtected = Component.requiresAuth;
  return (
    <ApolloProvider client={client}>
      <ThemeProvider theme={theme}>
        <GlobalStyle />
        {isProtected ? (
          <RequireAuth>
            <Component {...pageProps} />
          </RequireAuth>
        ) : (
          <Component {...pageProps} />
        )}
      </ThemeProvider>
    </ApolloProvider>
  );
}
