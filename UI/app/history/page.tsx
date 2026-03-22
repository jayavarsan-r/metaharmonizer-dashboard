'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { mockRunHistory } from '@/lib/mock-data';
import { Trash2, Eye } from 'lucide-react';
import { toast } from 'sonner';

export default function HistoryPage() {
  const [runs, setRuns] = useState(mockRunHistory);

  const handleDelete = (runId: string) => {
    setRuns(runs.filter(r => r.runId !== runId));
    toast.success('Run deleted from history');
  };

  const handleViewRun = (runId: string) => {
    // In a real app, this would navigate to the review page with that run's data
    toast.info(`Viewing run ${runId}`);
  };

  return (
    <AppLayout>
      <div className="flex-1 overflow-auto bg-background">
        <div className="max-w-7xl mx-auto px-6 py-8 space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              Run History
            </h1>
            <p className="text-muted-foreground mt-2">
              Previous harmonization runs ({runs.length})
            </p>
          </div>

          {runs.length > 0 ? (
            <div className="space-y-4">
              {runs.map((run) => (
                <Card key={run.runId} className="hover:border-primary/50 transition-colors">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <h3 className="text-lg font-semibold text-foreground">
                            {run.filename}
                          </h3>
                          <span className="px-2 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium capitalize">
                            {run.mode}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-4">
                          <div>
                            <p className="text-xs text-muted-foreground">Run ID</p>
                            <p className="font-mono text-sm font-semibold">{run.runId}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Date</p>
                            <p className="text-sm font-semibold">
                              {new Date(run.timestamp).toLocaleDateString()}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Total Fields</p>
                            <p className="text-sm font-semibold">{run.totalFields}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Matched</p>
                            <p className="text-sm font-semibold text-primary">
                              {run.matchedFields}/{run.totalFields}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Avg Confidence</p>
                            <p className="text-sm font-semibold text-primary">
                              {(run.avgConfidence * 100).toFixed(0)}%
                            </p>
                          </div>
                        </div>

                        {/* Stage Distribution */}
                        <div className="mt-4 pt-4 border-t border-border">
                          <p className="text-xs text-muted-foreground mb-2">Stage Distribution</p>
                          <div className="flex gap-2">
                            <div className="text-xs">
                              <span className="font-semibold text-blue-600">S1:</span> {run.stageBreakdown.stage1}
                            </div>
                            <div className="text-xs">
                              <span className="font-semibold text-green-600">S2:</span> {run.stageBreakdown.stage2}
                            </div>
                            <div className="text-xs">
                              <span className="font-semibold text-yellow-600">S3:</span> {run.stageBreakdown.stage3}
                            </div>
                            <div className="text-xs">
                              <span className="font-semibold text-emerald-600">S4:</span> {run.stageBreakdown.stage4}
                            </div>
                            <div className="text-xs">
                              <span className="font-semibold text-gray-600">Unmatched:</span> {run.stageBreakdown.unmatched}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-2 mt-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleViewRun(run.runId)}
                          className="gap-1"
                        >
                          <Eye className="h-4 w-4" />
                          View
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleDelete(run.runId)}
                          className="text-destructive hover:text-destructive gap-1"
                        >
                          <Trash2 className="h-4 w-4" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="pt-12 pb-12 text-center">
                <p className="text-muted-foreground">No previous runs found</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Upload a file and run harmonization to create a history entry
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
