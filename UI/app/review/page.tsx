'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/app-layout';
import { MappingTable } from '@/components/mapping-table';
import { EditMappingModal } from '@/components/edit-mapping-modal';
import { mockCurrentRun } from '@/lib/mock-data';
import { Mapping } from '@/lib/types';
import { toast } from 'sonner';

export default function ReviewPage() {
  const [mappings, setMappings] = useState<Mapping[]>(mockCurrentRun.mappings);
  const [editingMapping, setEditingMapping] = useState<Mapping | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleApprove = (mappingId: string) => {
    setMappings(
      mappings.map((m) =>
        m.id === mappingId ? { ...m, isApproved: !m.isApproved } : m
      )
    );
    const mapping = mappings.find(m => m.id === mappingId);
    if (mapping) {
      toast.success(`${mapping.originalColumn} ${mapping.isApproved ? 'unapproved' : 'approved'}`);
    }
  };

  const handleEdit = (mapping: Mapping) => {
    setEditingMapping(mapping);
    setModalOpen(true);
  };

  const handleSaveMapping = (updatedMapping: Mapping) => {
    setMappings(
      mappings.map((m) => (m.id === updatedMapping.id ? updatedMapping : m))
    );
    toast.success(`Mapping updated for "${updatedMapping.originalColumn}"`);
  };

  return (
    <AppLayout>
      <div className="flex-1 overflow-auto bg-background">
        <div className="max-w-7xl mx-auto px-6 py-8 space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              Review & Approve Mappings
            </h1>
            <p className="text-muted-foreground mt-2">
              File: <span className="font-semibold">{mockCurrentRun.filename}</span> • Mode:{' '}
              <span className="font-semibold capitalize">{mockCurrentRun.mode}</span> • Run ID:{' '}
              <span className="font-semibold">{mockCurrentRun.runId}</span>
            </p>
          </div>

          <MappingTable
            mappings={mappings}
            onEdit={handleEdit}
            onApprove={handleApprove}
          />
        </div>
      </div>

      <EditMappingModal
        mapping={editingMapping}
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingMapping(null);
        }}
        onSave={handleSaveMapping}
      />
    </AppLayout>
  );
}
