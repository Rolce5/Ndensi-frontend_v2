import React, { PropsWithChildren } from "react";

import { QueryProvider } from "./QueryProvider";
import { AuthProvider } from "./AuthProvider";
import { LocalizationProvider } from "./LocalizationProvider";
import { AppToast } from "@/components/ui/feedback/AppToast";
import { AppContextProvider } from "@/context/app/AppContext";

export function AppProvider({ children }: PropsWithChildren) {
  return (
    <AppContextProvider>
      <LocalizationProvider>
        <QueryProvider>
          <AuthProvider>
            {children}
            <AppToast />
          </AuthProvider>
        </QueryProvider>
      </LocalizationProvider>
    </AppContextProvider>
  );
}
