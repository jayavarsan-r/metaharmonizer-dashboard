export type MatchingMethod = 'exact' | 'fuzzy' | 'ontology' | 'semantic' | 'llm';
export type Stage = 'stage1' | 'stage2' | 'stage3' | 'stage4';
export type HarmonizationMode = 'auto' | 'manual';

export interface Mapping {
  id: string;
  originalColumn: string;
  suggestedField: string;
  confidenceScore: number;
  stage: Stage;
  method: MatchingMethod;
  isApproved: boolean;
  suggestions: Array<{
    field: string;
    score: number;
  }>;
  ontologyHints: string;
}

export interface HarmonizationRun {
  runId: string;
  filename: string;
  mode: HarmonizationMode;
  timestamp: string;
  totalFields: number;
  matchedFields: number;
  unmatchedFields: number;
  avgConfidence: number;
  stageBreakdown: {
    stage1: number;
    stage2: number;
    stage3: number;
    stage4: number;
    unmatched: number;
  };
  mappings: Mapping[];
}
