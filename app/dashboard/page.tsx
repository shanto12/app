"use client";

import { useEffect, useState } from 'react';
import { ProtectedRoute } from '@/components/auth/protected-route';
import { AppHeader } from '@/components/layout/app-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/supabase/client';
import { useAuth } from '@/lib/auth/auth-provider';
import Link from 'next/link';
import { Workflow, TrendingUp, Clock, Plus } from 'lucide-react';

interface WorkflowStats {
  total: number;
  active: number;
  draft: number;
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<WorkflowStats>({ total: 0, active: 0, draft: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadStats();
    }
  }, [user]);

  const loadStats = async () => {
    try {
      const { data: workflows, error } = await supabase
        .from('workflows')
        .select('status')
        .eq('user_id', user?.id);

      if (error) throw error;

      const total = workflows?.length || 0;
      const active = workflows?.filter(w => w.status === 'active').length || 0;
      const draft = workflows?.filter(w => w.status === 'draft').length || 0;

      setStats({ total, active, draft });
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <AppHeader />

        <main className="container py-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Dashboard</h1>
              <p className="mt-2 text-muted-foreground">
                Welcome back! Here's an overview of your workflows.
              </p>
            </div>
            <Link href="/workflows">
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                New Workflow
              </Button>
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Workflows</CardTitle>
                <Workflow className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{loading ? '...' : stats.total}</div>
                <p className="text-xs text-muted-foreground">
                  All workflows in your account
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Workflows</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{loading ? '...' : stats.active}</div>
                <p className="text-xs text-muted-foreground">
                  Currently running workflows
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Draft Workflows</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{loading ? '...' : stats.draft}</div>
                <p className="text-xs text-muted-foreground">
                  Workflows being designed
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Quick Start</CardTitle>
              <CardDescription>
                Get started with Cash Cow AI by creating your first workflow
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-4 rounded-lg border p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Workflow className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">Create a Workflow</h3>
                    <p className="text-sm text-muted-foreground">
                      Use our visual builder to design your automation workflow
                    </p>
                  </div>
                  <Link href="/workflows">
                    <Button>Get Started</Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </ProtectedRoute>
  );
}
