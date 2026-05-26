"use client";

import {
  ThemeProvider
} from "next-themes";

import {
  QueryProvider
} from "./query-provider";

export function Providers({

  children

}: {

  children:
    React.ReactNode;

}) {

  return (

    <ThemeProvider

      attribute="class"

      defaultTheme="dark"

      enableSystem={false}

      disableTransitionOnChange

      storageKey="oildash-theme"

    >

      <QueryProvider>

        {children}

      </QueryProvider>

    </ThemeProvider>

  );

}