"use client";
import { useCallback, useEffect, useState } from "react";
import { api } from "@/context/AuthContext";

export default function useList(url, key) {
  const [list, setList] = useState(null);
  const [error, setError] = useState("");

  const load = useCallback(
    () => api(url).then((d) => setList(d[key])).catch((e) => setError(e.message)),
    [url, key]
  );
  useEffect(() => { load(); }, [load]);

  // runs a change, then reloads the list
  async function run(...args) {
    setError("");
    try {
      const data = await api(...args);
      await load();
      return data;
    } catch (e) {
      setError(e.message);
    }
  }

  const status = error || (!list ? "Loading..." : list.length === 0 ? "Nothing here yet." : "");
  return { list: list || [], status, run };
}