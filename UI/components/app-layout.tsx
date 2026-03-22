'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Database, Upload, BarChart3, Download, History, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    {
      label: 'Upload',
      href: '/upload',
      icon: Upload,
      description: 'Upload & harmonize data',
    },
    {
      label: 'Review',
      href: '/review',
      icon: FileText,
      description: 'Review & approve mappings',
    },
    {
      label: 'Dashboard',
      href: '/dashboard',
      icon: BarChart3,
      description: 'Quality metrics',
    },
    {
      label: 'Export',
      href: '/export',
      icon: Download,
      description: 'Download results',
    },
    {
      label: 'History',
      href: '/history',
      icon: History,
      description: 'Previous runs',
    },
  ];

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-sidebar text-sidebar-foreground">
        <div className="flex h-16 items-center border-b border-sidebar-border px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-sidebar-primary text-sidebar-primary-foreground">
              <Database className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-sm font-bold">MetaHarmonizer</h1>
              <p className="text-xs opacity-75">Data Curation</p>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors',
                  isActive
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                    : 'hover:bg-sidebar-accent/20 text-sidebar-foreground'
                )}
              >
                <Icon className="h-5 w-5 flex-shrink-0" />
                <div className="flex-1">
                  <div className="font-medium">{item.label}</div>
                  <div className="text-xs opacity-75">{item.description}</div>
                </div>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {children}
      </main>
    </div>
  );
}
