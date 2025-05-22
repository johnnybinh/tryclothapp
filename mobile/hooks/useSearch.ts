import { useState } from "react";

export const useSearch = () => {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const searchItems = async (query: string) => {
    setLoading(true);
    try {
      const url = process.env.EXPO_PUBLIC_BACKEND_PATH;

      const res = await fetch(
        `http://${url}:8888/api/v1/search?query=${encodeURIComponent(query)}`
      );
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();
      setItems(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { items, loading, error, searchItems };
};
