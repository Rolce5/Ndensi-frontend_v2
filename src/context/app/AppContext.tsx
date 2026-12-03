import {
  createContext,
  type PropsWithChildren,
  useCallback,
  useContext,
  useState,
} from "react";

type AppContextValue = {
  toast: string | null;
  showToast: (message: string) => void;
  dismissToast: () => void;
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppContextProvider({ children }: PropsWithChildren) {
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  return (
    <AppContext.Provider value={{ toast, showToast, dismissToast }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useApp must be used within an AppContextProvider.");
  }

  return context;
}
