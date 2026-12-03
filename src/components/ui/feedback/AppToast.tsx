import { useEffect } from "react";

import { useApp } from "@/context/app/AppContext";
import { Toast } from "./Toast";

export function AppToast() {
  const { toast, dismissToast } = useApp();

  useEffect(() => {
    if (!toast) return;

    const timeout = setTimeout(dismissToast, 3000);
    return () => clearTimeout(timeout);
  }, [toast, dismissToast]);

  return <Toast message={toast} />;
}