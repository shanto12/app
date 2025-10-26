"use client";

import { useState, useRef } from 'react';
import { useDrag, useDrop, DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { WorkflowNode, WorkflowEdge } from '@/lib/types/workflow';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Plus, Trash2, Save } from 'lucide-react';

interface WorkflowCanvasProps {
  initialNodes?: WorkflowNode[];
  initialEdges?: WorkflowEdge[];
  onSave: (nodes: WorkflowNode[], edges: WorkflowEdge[]) => void;
  saving?: boolean;
}

const NODE_TYPES = [
  { type: 'trigger', label: 'Trigger', color: 'bg-blue-100 dark:bg-blue-900' },
  { type: 'action', label: 'Action', color: 'bg-green-100 dark:bg-green-900' },
  { type: 'condition', label: 'Condition', color: 'bg-yellow-100 dark:bg-yellow-900' },
  { type: 'delay', label: 'Delay', color: 'bg-purple-100 dark:bg-purple-900' },
];

interface DraggableNodeProps {
  node: WorkflowNode;
  onMove: (id: string, x: number, y: number) => void;
  onDelete: (id: string) => void;
}

function DraggableNode({ node, onMove, onDelete }: DraggableNodeProps) {
  const [{ isDragging }, drag] = useDrag({
    type: 'node',
    item: { id: node.id },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const nodeType = NODE_TYPES.find((t) => t.type === node.type);

  return (
    <div
      ref={drag}
      style={{
        position: 'absolute',
        left: node.position.x,
        top: node.position.y,
        opacity: isDragging ? 0.5 : 1,
        cursor: 'move',
      }}
      className="group"
    >
      <Card className={`relative w-40 p-3 ${nodeType?.color || 'bg-gray-100'}`}>
        <button
          onClick={() => onDelete(node.id)}
          className="absolute -right-2 -top-2 hidden rounded-full bg-destructive p-1 text-destructive-foreground group-hover:block"
        >
          <Trash2 className="h-3 w-3" />
        </button>
        <div className="text-sm font-medium">{node.data.label}</div>
        <div className="mt-1 text-xs text-muted-foreground">{nodeType?.label}</div>
      </Card>
    </div>
  );
}

function WorkflowCanvasInner({
  initialNodes = [],
  initialEdges = [],
  onSave,
  saving = false,
}: WorkflowCanvasProps) {
  const [nodes, setNodes] = useState<WorkflowNode[]>(initialNodes);
  const [edges, setEdges] = useState<WorkflowEdge[]>(initialEdges);
  const canvasRef = useRef<HTMLDivElement>(null);

  const [, drop] = useDrop({
    accept: 'node',
    drop: (item: { id: string }, monitor) => {
      const offset = monitor.getClientOffset();
      if (offset && canvasRef.current) {
        const canvasRect = canvasRef.current.getBoundingClientRect();
        const x = offset.x - canvasRect.left;
        const y = offset.y - canvasRect.top;
        handleMoveNode(item.id, x, y);
      }
    },
  });

  const handleAddNode = (type: string) => {
    const newNode: WorkflowNode = {
      id: `node-${Date.now()}`,
      type,
      position: { x: 100, y: 100 + nodes.length * 120 },
      data: { label: `${type} ${nodes.length + 1}` },
    };
    setNodes([...nodes, newNode]);
  };

  const handleMoveNode = (id: string, x: number, y: number) => {
    setNodes(nodes.map((node) => (node.id === id ? { ...node, position: { x, y } } : node)));
  };

  const handleDeleteNode = (id: string) => {
    setNodes(nodes.filter((node) => node.id !== id));
    setEdges(edges.filter((edge) => edge.source !== id && edge.target !== id));
  };

  const handleSave = () => {
    onSave(nodes, edges);
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 border-b p-4">
        <div className="flex flex-wrap gap-2">
          {NODE_TYPES.map((nodeType) => (
            <Button
              key={nodeType.type}
              variant="outline"
              size="sm"
              onClick={() => handleAddNode(nodeType.type)}
              className="gap-2"
            >
              <Plus className="h-4 w-4" />
              {nodeType.label}
            </Button>
          ))}
        </div>
        <div className="ml-auto">
          <Button onClick={handleSave} disabled={saving} className="gap-2">
            <Save className="h-4 w-4" />
            {saving ? 'Saving...' : 'Save Workflow'}
          </Button>
        </div>
      </div>

      <div
        ref={(node) => {
          drop(node);
          if (node && canvasRef) {
            (canvasRef as any).current = node;
          }
        }}
        className="relative flex-1 overflow-auto bg-muted/20 p-8"
        style={{
          backgroundImage:
            'radial-gradient(circle, hsl(var(--muted-foreground) / 0.1) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      >
        {nodes.length === 0 ? (
          <div className="flex h-full items-center justify-center">
            <div className="text-center text-muted-foreground">
              <p className="mb-2">No nodes yet</p>
              <p className="text-sm">Add nodes from the toolbar above to start building your workflow</p>
            </div>
          </div>
        ) : (
          nodes.map((node) => (
            <DraggableNode
              key={node.id}
              node={node}
              onMove={handleMoveNode}
              onDelete={handleDeleteNode}
            />
          ))
        )}
      </div>
    </div>
  );
}

export function WorkflowCanvas(props: WorkflowCanvasProps) {
  return (
    <DndProvider backend={HTML5Backend}>
      <WorkflowCanvasInner {...props} />
    </DndProvider>
  );
}
