import { useEffect, useState } from "react";

export function useFakeLoad(ms = 900, key: string | number = 0) {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setLoading(true);
    const id = setTimeout(() => setLoading(false), ms);
    return () => clearTimeout(id);
  }, [key, ms]);
  return loading;
}
