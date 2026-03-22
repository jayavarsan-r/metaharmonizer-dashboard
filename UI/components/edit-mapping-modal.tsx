'use client';

import { useState, useMemo } from 'react';
import { Mapping } from '@/lib/types';
import { schemaFields } from '@/lib/mock-data';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Textarea } from '@/components/ui/textarea';
import { Check, ChevronsUpDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EditMappingModalProps {
  mapping: Mapping | null;
  open: boolean;
  onClose: () => void;
  onSave: (updatedMapping: Mapping) => void;
}

export function EditMappingModal({
  mapping,
  open,
  onClose,
  onSave,
}: EditMappingModalProps) {
  const [selectedField, setSelectedField] = useState<string>(
    mapping?.suggestedField || ''
  );
  const [customField, setCustomField] = useState<string>('');
  const [customRule, setCustomRule] = useState<string>('');
  const [openCombo, setOpenCombo] = useState(false);

  if (!mapping) return null;

  // Search/filter suggestions
  const [searchTerm, setSearchTerm] = useState('');
  const filteredSuggestions = useMemo(() => {
    if (!searchTerm) return mapping.suggestions;
    return mapping.suggestions.filter((s) =>
      s.field.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, mapping.suggestions]);

  const handleSave = () => {
    const newField = customField || selectedField;
    if (!newField) {
      alert('Please select or enter a field');
      return;
    }

    const updatedMapping: Mapping = {
      ...mapping,
      suggestedField: newField,
    };

    onSave(updatedMapping);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Edit Mapping</DialogTitle>
          <DialogDescription>
            Update the mapping for "{mapping.originalColumn}"
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Original Column (Read-only) */}
          <div>
            <Label className="text-sm font-semibold">Original Column</Label>
            <div className="mt-2 p-3 rounded-lg bg-muted text-foreground font-medium border border-border">
              {mapping.originalColumn}
            </div>
          </div>

          {/* Schema Field Search with Dropdown Suggestions */}
          <div>
            <Label htmlFor="schema-search" className="text-sm font-semibold">
              Search Schema Field
            </Label>
            <Popover open={openCombo} onOpenChange={setOpenCombo}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  role="combobox"
                  aria-expanded={openCombo}
                  className="w-full justify-between mt-2"
                >
                  {selectedField || 'Select field...'}
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-full p-0" align="start">
                <Command>
                  <CommandInput
                    placeholder="Search fields..."
                    value={searchTerm}
                    onValueChange={setSearchTerm}
                  />
                  <CommandEmpty>No field found.</CommandEmpty>
                  <CommandList>
                    <CommandGroup heading="Suggested Fields">
                      {mapping.suggestions.map((suggestion) => (
                        <CommandItem
                          key={suggestion.field}
                          value={suggestion.field}
                          onSelect={(currentValue) => {
                            setSelectedField(
                              currentValue === selectedField ? '' : currentValue
                            );
                            setCustomField('');
                            setOpenCombo(false);
                          }}
                        >
                          <Check
                            className={cn(
                              'mr-2 h-4 w-4',
                              selectedField === suggestion.field
                                ? 'opacity-100'
                                : 'opacity-0'
                            )}
                          />
                          <span>{suggestion.field}</span>
                          <span className="ml-auto text-xs text-muted-foreground">
                            {(suggestion.score * 100).toFixed(0)}%
                          </span>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                    <CommandGroup heading="All Schema Fields">
                      {schemaFields.map((field) => (
                        <CommandItem
                          key={field}
                          value={field}
                          onSelect={(currentValue) => {
                            setSelectedField(
                              currentValue === selectedField ? '' : currentValue
                            );
                            setCustomField('');
                            setOpenCombo(false);
                          }}
                        >
                          <Check
                            className={cn(
                              'mr-2 h-4 w-4',
                              selectedField === field ? 'opacity-100' : 'opacity-0'
                            )}
                          />
                          {field}
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
          </div>

          {/* Ontology Hints */}
          <div>
            <Label className="text-sm font-semibold">Ontology Hints</Label>
            <div className="mt-2 p-3 rounded-lg bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 text-sm text-blue-900 dark:text-blue-100">
              {mapping.ontologyHints}
            </div>
          </div>

          {/* Manual Override */}
          <div>
            <Label htmlFor="manual-field" className="text-sm font-semibold">
              Manual Override (Custom Field)
            </Label>
            <Input
              id="manual-field"
              placeholder="Enter custom field name"
              value={customField}
              onChange={(e) => {
                setCustomField(e.target.value);
                if (e.target.value) setSelectedField('');
              }}
              className="mt-2"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Leave empty to use suggested field above
            </p>
          </div>

          {/* Add Custom Rule */}
          <div>
            <Label htmlFor="custom-rule" className="text-sm font-semibold">
              Add Custom Curation Rule (Optional)
            </Label>
            <Textarea
              id="custom-rule"
              placeholder="Define a rule for future harmonizations (e.g., 'If column contains &quot;age&quot;, map to age_at_diagnosis')"
              value={customRule}
              onChange={(e) => setCustomRule(e.target.value)}
              className="mt-2 resize-none"
              rows={3}
            />
            <p className="text-xs text-muted-foreground mt-1">
              Save curation rules to improve future harmonizations
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save Mapping</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
