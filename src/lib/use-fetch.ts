"use client";
import { useEffect, useState } from "react";
import { api } from "./api";

export function useFetch<T>(path: string, auth = false) {
  const [version, setVersion] = useState(0);
  const [result, setResult] = useState<{ key: string; path: string; data: T | null; error: string }>({ key: "", path: "", data: null, error: "" });
  const key = `${path}|${auth}|${version}`;

  useEffect(() => {
    let active = true;
    api<T>(path, { auth })
      .then((data) => active && setResult({ key, path, data, error: "" }))
      .catch((e) => active && setResult({ key, path, data: null, error: e instanceof Error ? e.message : "Could not load data." }));
    return () => {
      active = false;
    };
  }, [key, path, auth]);

  const loading = result.key !== key;
  return {
    data: result.path === path ? result.data : null,
    error: loading ? "" : result.error,
    loading,
    reload: () => setVersion((v) => v + 1),
  };
}
