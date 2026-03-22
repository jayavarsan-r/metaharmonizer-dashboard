'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppLayout } from '@/components/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Upload, FileText } from 'lucide-react';

export default function UploadPage() {
  const router = useRouter();
  const [mode, setMode] = useState<'auto' | 'manual'>('auto');
  const [isDragging, setIsDragging] = useState(false);

  const handleUpload = () => {
    // Mock upload - navigate to review page with sample data
    router.push('/review');
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  return (
    <AppLayout>
      <div className="flex-1 overflow-auto bg-background">
        <div className="max-w-3xl mx-auto px-6 py-8 space-y-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Upload Data</h1>
            <p className="text-muted-foreground mt-2">
              Upload your CSV/TSV file to begin harmonization
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Upload Section */}
            <Card>
              <CardHeader>
                <CardTitle>Select File</CardTitle>
                <CardDescription>
                  Supports CSV and TSV formats
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                    isDragging
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <Upload className="h-8 w-8 mx-auto mb-3 text-muted-foreground" />
                  <p className="text-sm font-medium text-foreground mb-1">
                    Drag and drop your file here
                  </p>
                  <p className="text-xs text-muted-foreground mb-4">
                    or click to browse
                  </p>
                  <input
                    type="file"
                    accept=".csv,.tsv,.txt"
                    className="hidden"
                    id="file-input"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => document.getElementById('file-input')?.click()}
                  >
                    Browse Files
                  </Button>
                </div>

                <div className="p-3 rounded-lg bg-card border border-border space-y-2">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium text-foreground">
                      cancer_cohort_metadata.csv
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    10 columns, 150 rows
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Mode Selection */}
            <Card>
              <CardHeader>
                <CardTitle>Harmonization Mode</CardTitle>
                <CardDescription>
                  Choose how to match columns to standard fields
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:bg-card/50 cursor-pointer">
                    <RadioGroup value={mode} onValueChange={(v) => setMode(v as 'auto' | 'manual')}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="auto" id="auto" />
                        <Label htmlFor="auto" className="cursor-pointer flex-1">
                          <div className="font-medium text-foreground">Automatic</div>
                          <p className="text-xs text-muted-foreground">
                            Uses matching algorithms to suggest mappings
                          </p>
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:bg-card/50 cursor-pointer">
                    <RadioGroup value={mode} onValueChange={(v) => setMode(v as 'auto' | 'manual')}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="manual" id="manual" />
                        <Label htmlFor="manual" className="cursor-pointer flex-1">
                          <div className="font-medium text-foreground">Manual</div>
                          <p className="text-xs text-muted-foreground">
                            You specify the mappings for each field
                          </p>
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800">
                  <p className="text-xs text-blue-900 dark:text-blue-100">
                    <strong>Tip:</strong> Automatic mode runs harmonization algorithms to suggest field mappings. You can then review and edit suggestions before approval.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex gap-3 justify-end">
            <Button variant="outline">Cancel</Button>
            <Button onClick={handleUpload} className="gap-2">
              <Upload className="h-4 w-4" />
              Upload & Run Harmonization
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
