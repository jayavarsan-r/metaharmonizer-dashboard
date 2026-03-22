'use client';

import { useRouter } from 'next/navigation';
import { AppLayout } from '@/components/app-layout';
import { Button } from '@/components/ui/button';
import { Upload } from 'lucide-react';

export default function Home() {
  const router = useRouter();

  return (
    <AppLayout>
      <div className="flex flex-1 items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-8 text-center max-w-xl px-6">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tight text-foreground">
              MetaHarmonizer
            </h1>
            <p className="text-lg text-muted-foreground">
              Biomedical data harmonization and curation platform
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Map your data to standard medical ontologies with confidence scoring, staged review workflow, and quality metrics.
            </p>
          </div>

          <Button
            size="lg"
            onClick={() => router.push('/upload')}
            className="gap-2"
          >
            <Upload className="h-5 w-5" />
            Get Started - Upload Data
          </Button>

          <div className="grid grid-cols-3 gap-4 w-full text-left pt-4">
            <div className="p-4 rounded-lg bg-card border border-border">
              <div className="text-2xl font-bold text-primary">10</div>
              <p className="text-xs text-muted-foreground">Current Fields</p>
            </div>
            <div className="p-4 rounded-lg bg-card border border-border">
              <div className="text-2xl font-bold text-primary">8</div>
              <p className="text-xs text-muted-foreground">Matched Fields</p>
            </div>
            <div className="p-4 rounded-lg bg-card border border-border">
              <div className="text-2xl font-bold text-primary">89%</div>
              <p className="text-xs text-muted-foreground">Avg Confidence</p>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
