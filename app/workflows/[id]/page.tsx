"use client";

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ProtectedRoute } from '@/components/auth/protected-route';
import { AppHeader } from '@/components/layout/app-header';
import { WorkflowCanvas } from '@/components/workflow/workflow-canvas';
import { supabase } from '@/lib/supabase/client';
import { Workflow, WorkflowNode, WorkflowEdge } from '@/lib/types/workflow';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Save } from 'lucide-react';
import { toast } from 'sonner';
import Link from 'next/link';

export default function WorkflowEditorPage() {
  const params = useParams();
  const router = useRouter();
  const [workflow, setWorkflow] = useState<Workflow | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    loadWorkflow();
  }, [params.id]);

  const loadWorkflow = async () => {
    try {
      const { data, error } = await supabase
        .from('workflows')
        .select('*')
        .eq('id', params.id)
        .single();

      if (error) throw error;

      setWorkflow(data);
      setName(data.name);
      setDescription(data.description);
    } catch (error: any) {
      toast.error('Failed to load workflow');
      router.push('/workflows');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveCanvas = async (nodes: WorkflowNode[], edges: WorkflowEdge[]) => {
    setSaving(true);
    try {
      const { error } = await supabase
        .from('workflows')
        .update({
          canvas_data: { nodes, edges },
          name,
          description,
        })
        .eq('id', params.id);

      if (error) throw error;

      toast.success('Workflow saved successfully');
    } catch (error: any) {
      toast.error('Failed to save workflow');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveMetadata = async () => {
    setSaving(true);
    try {
      const { error } = await supabase
        .from('workflows')
        .update({
          name,
          description,
        })
        .eq('id', params.id);

      if (error) throw error;

      toast.success('Workflow details updated');
    } catch (error: any) {
      toast.error('Failed to update workflow');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="flex h-screen items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="flex h-screen flex-col">
        <AppHeader />

        <div className="border-b p-4">
          <div className="container flex items-center gap-4">
            <Link href="/workflows">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
            </Link>

            <div className="flex-1 space-y-2">
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Workflow name"
                className="text-lg font-semibold"
              />
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Workflow description"
                rows={1}
                className="resize-none text-sm"
              />
            </div>

            <Button onClick={handleSaveMetadata} disabled={saving} variant="outline" className="gap-2">
              <Save className="h-4 w-4" />
              Save Details
            </Button>
          </div>
        </div>

        <div className="flex-1 overflow-hidden">
          {workflow && (
            <WorkflowCanvas
              initialNodes={workflow.canvas_data?.nodes || []}
              initialEdges={workflow.canvas_data?.edges || []}
              onSave={handleSaveCanvas}
              saving={saving}
            />
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
