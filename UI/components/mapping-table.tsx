'use client';

import { useState, useMemo } from 'react';
import { Mapping } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ChevronUp, ChevronDown, Edit2 } from 'lucide-react';

interface MappingTableProps {
  mappings: Mapping[];
  onEdit: (mapping: Mapping) => void;
  onApprove: (mappingId: string) => void;
}

export function MappingTable({ mappings, onEdit, onApprove }: MappingTableProps) {
  const [sortBy, setSortBy] = useState<keyof Mapping>('confidenceScore');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [confidenceRange, setConfidenceRange] = useState<[number, number]>([0, 1]);
  const [stageFilter, setStageFilter] = useState<string>('all');
  const [showUnmatchedOnly, setShowUnmatchedOnly] = useState(false);

  // Filter and sort
  const filtered = useMemo(() => {
    return mappings.filter((m) => {
      if (showUnmatchedOnly && m.confidenceScore > 0) return false;
      if (m.confidenceScore < confidenceRange[0] || m.confidenceScore > confidenceRange[1])
        return false;
      if (stageFilter !== 'all' && m.stage !== stageFilter && !(stageFilter === 'unmatched' && m.confidenceScore === 0))
        return false;
      return true;
    });
  }, [mappings, confidenceRange, stageFilter, showUnmatchedOnly]);

  const sorted = useMemo(() => {
    const copy = [...filtered];
    copy.sort((a, b) => {
      const aVal = a[sortBy];
      const bVal = b[sortBy];
      const order = sortDirection === 'asc' ? 1 : -1;
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return (aVal - bVal) * order;
      }
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return aVal.localeCompare(bVal) * order;
      }
      return 0;
    });
    return copy;
  }, [filtered, sortBy, sortDirection]);

  const getConfidenceColor = (score: number) => {
    if (score === 0) return 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400';
    if (score >= 0.9) return 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-200';
    if (score >= 0.75) return 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200';
    if (score >= 0.6) return 'bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-200';
    return 'bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-200';
  };

  const toggleSort = (column: keyof Mapping) => {
    if (sortBy === column) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortDirection('desc');
    }
  };

  const SortIcon = ({ column }: { column: keyof Mapping }) => {
    if (sortBy !== column) return <ChevronUp className="h-4 w-4 opacity-40" />;
    return sortDirection === 'desc' ? (
      <ChevronDown className="h-4 w-4" />
    ) : (
      <ChevronUp className="h-4 w-4" />
    );
  };

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="space-y-4 p-4 bg-card border border-border rounded-lg">
        <div>
          <Label className="text-sm font-medium">Confidence Range: {confidenceRange[0].toFixed(2)} - {confidenceRange[1].toFixed(2)}</Label>
          <Slider
            min={0}
            max={1}
            step={0.01}
            value={confidenceRange}
            onValueChange={(v) => setConfidenceRange(v as [number, number])}
            className="mt-2"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="stage-filter" className="text-sm font-medium">Stage Filter</Label>
            <Select value={stageFilter} onValueChange={setStageFilter}>
              <SelectTrigger id="stage-filter" className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Stages</SelectItem>
                <SelectItem value="stage1">Stage 1</SelectItem>
                <SelectItem value="stage2">Stage 2</SelectItem>
                <SelectItem value="stage3">Stage 3</SelectItem>
                <SelectItem value="stage4">Stage 4</SelectItem>
                <SelectItem value="unmatched">Unmatched</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-end">
            <label className="flex items-center gap-2 cursor-pointer">
              <Checkbox
                checked={showUnmatchedOnly}
                onCheckedChange={(checked) => setShowUnmatchedOnly(checked === true)}
              />
              <span className="text-sm">Unmatched only</span>
            </label>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="text-left font-semibold p-3 w-32">
                  <button
                    onClick={() => toggleSort('originalColumn')}
                    className="flex items-center gap-1 hover:text-primary transition-colors"
                  >
                    Original Column
                    <SortIcon column="originalColumn" />
                  </button>
                </th>
                <th className="text-left font-semibold p-3 w-32">
                  <button
                    onClick={() => toggleSort('suggestedField')}
                    className="flex items-center gap-1 hover:text-primary transition-colors"
                  >
                    Suggested Field
                    <SortIcon column="suggestedField" />
                  </button>
                </th>
                <th className="text-left font-semibold p-3 w-28">
                  <button
                    onClick={() => toggleSort('confidenceScore')}
                    className="flex items-center gap-1 hover:text-primary transition-colors"
                  >
                    Confidence
                    <SortIcon column="confidenceScore" />
                  </button>
                </th>
                <th className="text-left font-semibold p-3 w-20">
                  <button
                    onClick={() => toggleSort('stage')}
                    className="flex items-center gap-1 hover:text-primary transition-colors"
                  >
                    Stage
                    <SortIcon column="stage" />
                  </button>
                </th>
                <th className="text-left font-semibold p-3 w-24">
                  <button
                    onClick={() => toggleSort('method')}
                    className="flex items-center gap-1 hover:text-primary transition-colors"
                  >
                    Method
                    <SortIcon column="method" />
                  </button>
                </th>
                <th className="text-center font-semibold p-3 w-16">Edit</th>
                <th className="text-center font-semibold p-3 w-16">Approve</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((mapping) => (
                <tr
                  key={mapping.id}
                  className="border-b border-border hover:bg-muted/30 transition-colors"
                >
                  <td className="p-3 font-medium">{mapping.originalColumn || 'N/A'}</td>
                  <td className="p-3">
                    {mapping.suggestedField ? (
                      <span className="text-primary font-medium">{mapping.suggestedField}</span>
                    ) : (
                      <span className="text-muted-foreground italic">Unmatched</span>
                    )}
                  </td>
                  <td className="p-3">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${getConfidenceColor(
                        mapping.confidenceScore
                      )}`}
                    >
                      {mapping.confidenceScore > 0
                        ? `${(mapping.confidenceScore * 100).toFixed(0)}%`
                        : 'N/A'}
                    </span>
                  </td>
                  <td className="p-3">
                    <span className="px-2 py-1 rounded bg-secondary/20 text-secondary-foreground text-xs font-medium">
                      {mapping.stage === 'stage1' && 'S1'}
                      {mapping.stage === 'stage2' && 'S2'}
                      {mapping.stage === 'stage3' && 'S3'}
                      {mapping.stage === 'stage4' && 'S4'}
                    </span>
                  </td>
                  <td className="p-3 text-xs">
                    <span className="px-2 py-1 rounded bg-primary/10 text-primary font-medium">
                      {mapping.method}
                    </span>
                  </td>
                  <td className="p-3 text-center">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onEdit(mapping)}
                      className="h-8 w-8 p-0"
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                  </td>
                  <td className="p-3 text-center">
                    <Checkbox
                      checked={mapping.isApproved}
                      onCheckedChange={() => onApprove(mapping.id)}
                      className="h-5 w-5"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 bg-card border border-border rounded-lg">
          <div className="text-2xl font-bold text-primary">
            {mappings.length - mappings.filter(m => m.confidenceScore === 0).length}
          </div>
          <p className="text-xs text-muted-foreground mt-1">Matched Fields</p>
        </div>
        <div className="p-4 bg-card border border-border rounded-lg">
          <div className="text-2xl font-bold text-primary">
            {(
              mappings
                .filter(m => m.confidenceScore > 0)
                .reduce((sum, m) => sum + m.confidenceScore, 0) /
              (mappings.filter(m => m.confidenceScore > 0).length || 1)
            ).toFixed(2)}
          </div>
          <p className="text-xs text-muted-foreground mt-1">Avg Confidence</p>
        </div>
        <div className="p-4 bg-card border border-border rounded-lg">
          <div className="text-2xl font-bold text-primary">
            {mappings.filter(m => m.isApproved).length}/{mappings.length}
          </div>
          <p className="text-xs text-muted-foreground mt-1">Approved</p>
        </div>
      </div>
    </div>
  );
}
