import { useState, useEffect } from "react";
import { apiClient } from "../apiConfig";

interface Agent {
  id: string;
  name: string;
  description?: string;
  status: "IDLE" | "RUNNING" | "ERROR" | "OFFLINE";
  createdAt: string;
}

export function useAgents() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchAgents();
  }, []);

  const fetchAgents = async () => {
    try {
      const response = await apiClient.get<{ agents: Agent[] }>("/agents");
      setAgents(response.data.agents);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const refresh = () => {
    setLoading(true);
    setError(null);
    fetchAgents();
  };

  return { agents, loading, error, refresh };
}
