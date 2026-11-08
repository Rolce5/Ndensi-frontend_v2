import React, { PropsWithChildren } from "react";

import { QueryProvider } from "./QueryProvider";
import { AuthProvider } from "./AuthProvider";
import { LocalizationProvider } from "./LocalizationProvider";

export function AppProvider({ children }: PropsWithChildren) {
  return (
    <LocalizationProvider>
      <QueryProvider>
        <AuthProvider>{children}</AuthProvider>
      </QueryProvider>
    </LocalizationProvider>
  );
}
