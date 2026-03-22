'use client';

import { HarmonizationRun, Mapping } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts';

interface QualityDashboardProps {
  run: HarmonizationRun;
}

export function QualityDashboard({ run }: QualityDashboardProps) {
  // Confidence histogram data
  const confidenceHistogramData = generateConfidenceHistogram(run.mappings);

  // Stage breakdown data
  const stageBreakdownData = [
    { stage: 'Stage 1', count: run.stageBreakdown.stage1, fill: '#60a5fa' },
    { stage: 'Stage 2', count: run.stageBreakdown.stage2, fill: '#34d399' },
    { stage: 'Stage 3', count: run.stageBreakdown.stage3, fill: '#fbbf24' },
    { stage: 'Stage 4', count: run.stageBreakdown.stage4, fill: '#10b981' },
  ];

  // Unmatched fields
  const unmatchedFields = run.mappings.filter((m) => m.confidenceScore === 0);

  const matchPercentage = run.matchedFields > 0 
    ? ((run.matchedFields / run.totalFields) * 100).toFixed(1)
    : '0';

  return (
    <div className="space-y-6">
      {/* Run Metadata Card */}
      <Card>
        <CardHeader>
          <CardTitle>Run Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Run ID</p>
              <p className="font-mono text-sm font-semibold">{run.runId}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Filename</p>
              <p className="font-medium">{run.filename}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Mode</p>
              <p className="font-medium capitalize">{run.mode}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Timestamp</p>
              <p className="font-medium text-sm">{new Date(run.timestamp).toLocaleString()}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Metrics */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Fields
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{run.totalFields}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Match Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">{matchPercentage}%</div>
            <p className="text-xs text-muted-foreground mt-1">
              {run.matchedFields} of {run.totalFields} matched
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Average Confidence
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">
              {(run.avgConfidence * 100).toFixed(0)}%
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Unmatched Fields
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-accent">{run.unmatchedFields}</div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Confidence Histogram */}
        <Card>
          <CardHeader>
            <CardTitle>Confidence Score Distribution</CardTitle>
            <CardDescription>Histogram of mapping confidence scores</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={confidenceHistogramData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="bin" stroke="var(--muted-foreground)" />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--border)',
                  }}
                />
                <Bar dataKey="count" fill="var(--primary)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Stage Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Matching Stage Distribution</CardTitle>
            <CardDescription>Count of mappings by matching stage</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={stageBreakdownData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="stage" stroke="var(--muted-foreground)" />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--border)',
                  }}
                />
                <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                  {stageBreakdownData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Unmatched Fields List */}
      <Card>
        <CardHeader>
          <CardTitle>Unmatched Fields</CardTitle>
          <CardDescription>
            Fields that could not be automatically mapped ({unmatchedFields.length})
          </CardDescription>
        </CardHeader>
        <CardContent>
          {unmatchedFields.length > 0 ? (
            <div className="space-y-3">
              {unmatchedFields.map((field) => (
                <div
                  key={field.id}
                  className="p-3 rounded-lg border border-border bg-card/50 hover:bg-card transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-foreground">
                        {field.originalColumn}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {field.ontologyHints}
                      </p>
                    </div>
                    <span className="text-xs px-2 py-1 rounded-full bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-200 font-medium">
                      Manual Review Needed
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground text-center py-8">
              All fields have been successfully matched!
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function generateConfidenceHistogram(mappings: Mapping[]) {
  const bins = [
    { bin: '0.0-0.2', range: [0, 0.2] },
    { bin: '0.2-0.4', range: [0.2, 0.4] },
    { bin: '0.4-0.6', range: [0.4, 0.6] },
    { bin: '0.6-0.8', range: [0.6, 0.8] },
    { bin: '0.8-1.0', range: [0.8, 1.0] },
  ];

  return bins.map((bin) => ({
    bin: bin.bin,
    count: mappings.filter(
      (m) =>
        m.confidenceScore > 0 &&
        m.confidenceScore >= bin.range[0] &&
        m.confidenceScore <= bin.range[1]
    ).length,
  }));
}
