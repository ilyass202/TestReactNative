import { client } from '@/lib/apollo';
import { ApolloProvider } from "@apollo/client/react";
import { Stack } from 'expo-router';
import React from 'react';
import 'react-native-reanimated';
import '../global.css';

export default function RootLayout() {

  return (
    <ApolloProvider client={client}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="index" options={{ headerShown: false }} />
      </Stack>
    </ApolloProvider>
  );
}
