'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { mockCurrentRun } from '@/lib/mock-data';
import { Download, FileText, Send } from 'lucide-react';
import { toast } from 'sonner';

export default function ExportPage() {
  const [exporting, setExporting] = useState(false);

  const handleDownloadHarmonizedCSV = async () => {
    setExporting(true);
    // Simulate export
    await new Promise(r => setTimeout(r, 500));
    
    // Create mock CSV content
    const csvContent = mockCurrentRun.mappings
      .filter(m => m.suggestedField)
      .map(m => `${m.originalColumn},${m.suggestedField},${(m.confidenceScore * 100).toFixed(0)}%`)
      .join('\n');
    
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent('original_column,harmonized_field,confidence\n' + csvContent));
    element.setAttribute('download', `harmonized_${mockCurrentRun.runId}.csv`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    
    setExporting(false);
    toast.success('Harmonized CSV downloaded');
  };

  const handleDownloadMappingReport = async () => {
    setExporting(true);
    await new Promise(r => setTimeout(r, 500));
    
    // Create mock mapping report
    const reportContent = mockCurrentRun.mappings
      .map(m => `${m.originalColumn} → ${m.suggestedField || 'UNMATCHED'} (${(m.confidenceScore * 100).toFixed(0)}%, Stage: ${m.stage}, Method: ${m.method})`)
      .join('\n');
    
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(reportContent));
    element.setAttribute('download', `mapping_report_${mockCurrentRun.runId}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    
    setExporting(false);
    toast.success('Mapping report downloaded');
  };

  const handleSendToCBioPortal = async () => {
    setExporting(true);
    await new Promise(r => setTimeout(r, 800));
    setExporting(false);
    toast.success('Data sent to cBioPortal loader');
  };

  return (
    <AppLayout>
      <div className="flex-1 overflow-auto bg-background">
        <div className="max-w-4xl mx-auto px-6 py-8 space-y-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              Export Results
            </h1>
            <p className="text-muted-foreground mt-2">
              Download harmonized data or send to external systems
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Download Harmonized CSV */}
            <Card className="hover:border-primary/50 transition-colors">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Download className="h-5 w-5" />
                  Harmonized CSV
                </CardTitle>
                <CardDescription>
                  Download the harmonized data with suggested fields
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Export your original data mapped to standard fields. Includes only matched columns.
                </p>
                <div className="p-3 rounded-lg bg-muted/30 border border-border font-mono text-xs">
                  <div>original_column, harmonized_field, confidence</div>
                  <div>Diagnosis Age, age_at_diagnosis, 95%</div>
                  <div>Gender, sex, 98%</div>
                  <div>...</div>
                </div>
                <Button
                  onClick={handleDownloadHarmonizedCSV}
                  disabled={exporting}
                  className="w-full"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download CSV
                </Button>
              </CardContent>
            </Card>

            {/* Download Mapping Report */}
            <Card className="hover:border-primary/50 transition-colors">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Mapping Report
                </CardTitle>
                <CardDescription>
                  Detailed mapping report with quality metrics
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Get a detailed report of all mappings with confidence scores, stages, and methods.
                </p>
                <div className="p-3 rounded-lg bg-muted/30 border border-border font-mono text-xs">
                  <div>Diagnosis Age → age_at_diagnosis (95%, stage4, semantic)</div>
                  <div>Gender → sex (98%, stage1, exact)</div>
                  <div>Disease Status → disease_status (87%, stage3, fuzzy)</div>
                  <div>...</div>
                </div>
                <Button
                  onClick={handleDownloadMappingReport}
                  disabled={exporting}
                  className="w-full"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download Report
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* cBioPortal Integration */}
          <Card className="border-blue-200 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-950/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Send className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                Send to cBioPortal
              </CardTitle>
              <CardDescription>
                Upload harmonized data directly to cBioPortal loader
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <p className="text-sm">
                  <strong>Status:</strong> Ready to send
                </p>
                <p className="text-sm text-muted-foreground">
                  {mockCurrentRun.matchedFields} matched fields • {(mockCurrentRun.avgConfidence * 100).toFixed(0)}% average confidence
                </p>
              </div>
              <Button
                onClick={handleSendToCBioPortal}
                disabled={exporting}
                className="w-full"
              >
                <Send className="h-4 w-4 mr-2" />
                Send to cBioPortal Loader
              </Button>
              <p className="text-xs text-muted-foreground">
                This is a mock integration for demonstration purposes.
              </p>
            </CardContent>
          </Card>

          {/* Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Export Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Run ID</p>
                  <p className="font-mono font-semibold text-sm">{mockCurrentRun.runId}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Filename</p>
                  <p className="font-semibold">{mockCurrentRun.filename}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Fields</p>
                  <p className="font-semibold">{mockCurrentRun.totalFields}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Matched Fields</p>
                  <p className="font-semibold">{mockCurrentRun.matchedFields}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
