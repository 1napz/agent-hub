import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Play, Pause, Trash2 } from "lucide-react";

interface AgentCardProps {
  agent: {
    id: string;
    name: string;
    description?: string;
    status: "IDLE" | "RUNNING" | "ERROR" | "OFFLINE";
    createdAt: string;
  };
  onExecute?: (agentId: string) => void;
  onToggle?: (agentId: string) => void;
  onDelete?: (agentId: string) => void;
}

export function AgentCard({
  agent,
  onExecute,
  onToggle,
  onDelete,
}: AgentCardProps) {
  const statusColor = {
    IDLE: "bg-green-500",
    RUNNING: "bg-blue-500",
    ERROR: "bg-red-500",
    OFFLINE: "bg-gray-500",
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle>{agent.name}</CardTitle>
            <CardDescription>{agent.description}</CardDescription>
          </div>
          <Badge className={statusColor[agent.status]}>
            {agent.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onExecute?.(agent.id)}
          >
            <Play className="h-3 w-3 mr-1" />
            Execute
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onToggle?.(agent.id)}
          >
            <Pause className="h-3 w-3 mr-1" />
            Toggle
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete?.(agent.id)}
          >
            <Trash2 className="h-3 w-3" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
