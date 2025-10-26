import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Navbar } from '@/components/landing/navbar';
import { ArrowRight, Zap, Workflow, TrendingUp, Shield, Users, Clock } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="container flex min-h-screen flex-col items-center justify-center gap-8 pt-16">
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm">
            <Zap className="h-4 w-4 text-primary" />
            <span>AI-Powered Workflow Automation</span>
          </div>

          <h1 className="max-w-4xl text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl">
            Transform Your Business with{' '}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Intelligent Automation
            </span>
          </h1>

          <p className="max-w-2xl text-lg text-muted-foreground sm:text-xl">
            Build powerful workflows visually, automate repetitive tasks, and scale your operations
            with Cash Cow AI. No coding required.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Link href="/signup">
              <Button size="lg" className="gap-2">
                Start Building Free
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline">
                Sign In
              </Button>
            </Link>
          </div>

          <div className="flex items-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              <span>Secure & Private</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>24/7 Automation</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span>Team Collaboration</span>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-24">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need to automate
          </h2>
          <p className="text-lg text-muted-foreground">
            Powerful features designed for teams of all sizes
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <Card className="border-2 transition-all hover:shadow-lg">
            <CardHeader>
              <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900">
                <Workflow className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <CardTitle>Visual Workflow Builder</CardTitle>
              <CardDescription>
                Design complex workflows with an intuitive drag-and-drop interface.
                No coding skills required.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 transition-all hover:shadow-lg">
            <CardHeader>
              <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-cyan-100 dark:bg-cyan-900">
                <Zap className="h-6 w-6 text-cyan-600 dark:text-cyan-400" />
              </div>
              <CardTitle>AI-Powered Intelligence</CardTitle>
              <CardDescription>
                Leverage artificial intelligence to optimize your workflows and make
                data-driven decisions automatically.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 transition-all hover:shadow-lg">
            <CardHeader>
              <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-900">
                <TrendingUp className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <CardTitle>Real-Time Analytics</CardTitle>
              <CardDescription>
                Monitor workflow performance with detailed analytics and insights
                to continuously improve efficiency.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 transition-all hover:shadow-lg">
            <CardHeader>
              <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-violet-100 dark:bg-violet-900">
                <Shield className="h-6 w-6 text-violet-600 dark:text-violet-400" />
              </div>
              <CardTitle>Enterprise Security</CardTitle>
              <CardDescription>
                Bank-level encryption and security measures to protect your data
                and maintain compliance.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 transition-all hover:shadow-lg">
            <CardHeader>
              <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-orange-100 dark:bg-orange-900">
                <Users className="h-6 w-6 text-orange-600 dark:text-orange-400" />
              </div>
              <CardTitle>Team Collaboration</CardTitle>
              <CardDescription>
                Work together seamlessly with role-based access control and
                real-time collaboration features.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 transition-all hover:shadow-lg">
            <CardHeader>
              <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-pink-100 dark:bg-pink-900">
                <Clock className="h-6 w-6 text-pink-600 dark:text-pink-400" />
              </div>
              <CardTitle>Scheduled Automation</CardTitle>
              <CardDescription>
                Set workflows to run automatically on schedules or triggers,
                saving countless hours every week.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      <section className="container py-24">
        <Card className="border-2 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950">
          <CardContent className="flex flex-col items-center gap-6 p-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to automate your workflows?
            </h2>
            <p className="max-w-2xl text-lg text-muted-foreground">
              Join thousands of teams already saving time and money with Cash Cow AI.
              Start your free trial today.
            </p>
            <Link href="/signup">
              <Button size="lg" className="gap-2">
                Get Started Now
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>

      <footer className="border-t py-8">
        <div className="container text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Cash Cow AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
