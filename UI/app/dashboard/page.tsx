'use client';

import { AppLayout } from '@/components/app-layout';
import { QualityDashboard } from '@/components/quality-dashboard';
import { mockCurrentRun } from '@/lib/mock-data';

export default function DashboardPage() {
  return (
    <AppLayout>
      <div className="flex-1 overflow-auto bg-background">
        <div className="max-w-7xl mx-auto px-6 py-8 space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              Quality Dashboard
            </h1>
            <p className="text-muted-foreground mt-2">
              View harmonization metrics and quality indicators
            </p>
          </div>

          <QualityDashboard run={mockCurrentRun} />
        </div>
      </div>
    </AppLayout>
  );
}
