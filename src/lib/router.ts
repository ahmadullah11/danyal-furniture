import { useEffect, useMemo, useState } from "react";

export type Route = { path: string; parts: string[]; query: URLSearchParams };

const read = () => window.location.hash.replace(/^#/, "") || "/";

export function useRoute(): Route {
  const [hash, setHash] = useState(read);

  useEffect(() => {
    const onChange = () => setHash(read());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return useMemo(() => {
    const [path, search = ""] = hash.split("?");
    return {
      path,
      parts: path.split("/").filter(Boolean),
      query: new URLSearchParams(search),
    };
  }, [hash]);
}

export function go(path: string) {
  window.location.hash = path;
}
