"use client";

import { createContext, useEffect, useMemo, useState } from "react";

export const LoaderContext = createContext({
  isLoaded: true,
  loaded: true,
  setLoaded: () => {},
});

export default function LoaderGate({ children }) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setLoaded(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const value = useMemo(
    () => ({
      isLoaded: loaded,
      loaded,
      setLoaded,
    }),
    [loaded],
  );

  return (
    <LoaderContext.Provider value={value}>
      {children}
    </LoaderContext.Provider>
  );
}
