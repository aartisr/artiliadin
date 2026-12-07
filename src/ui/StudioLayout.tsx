import React from 'react';

export const PageContainer: React.FC<React.PropsWithChildren<{ className?: string }>> = ({
  children,
  className = '',
}) => <div className={`mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 ${className}`}>{children}</div>;

export const Panel: React.FC<React.PropsWithChildren<{ className?: string }>> = ({
  children,
  className = '',
}) => (
  <section
    className={`rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 ${className}`}
  >
    {children}
  </section>
);

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  description,
  action,
  className = '',
}) => (
  <div
    className={`flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-end sm:justify-between dark:border-slate-800 ${className}`}
  >
    <div className="min-w-0">
      {eyebrow && (
        <div className="mb-1 text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
          {eyebrow}
        </div>
      )}
      <h2 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h2>
      {description && <p className="mt-1 max-w-3xl text-xs leading-relaxed text-slate-500 dark:text-slate-400">{description}</p>}
    </div>
    {action && <div className="shrink-0">{action}</div>}
  </div>
);

interface MetricCardProps {
  label: string;
  value: React.ReactNode;
  detail?: string;
  icon?: React.ReactNode;
  tone?: 'default' | 'indigo' | 'emerald' | 'amber';
}

const metricToneClasses = {
  default: 'border-slate-200 dark:border-slate-800',
  indigo: 'border-indigo-200 dark:border-indigo-900',
  emerald: 'border-emerald-200 dark:border-emerald-900',
  amber: 'border-amber-200 dark:border-amber-900',
} as const;

export const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  detail,
  icon,
  tone = 'default',
}) => (
  <div className={`min-w-0 rounded-xl border bg-white p-4 dark:bg-slate-900 ${metricToneClasses[tone]}`}>
    <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
      {icon}
      <span className="truncate">{label}</span>
    </div>
    <div className="mt-1 truncate font-mono text-lg font-bold tabular-nums text-slate-900 dark:text-white">{value}</div>
    {detail && <div className="mt-0.5 text-[11px] leading-snug text-slate-500 dark:text-slate-400">{detail}</div>}
  </div>
);

interface SegmentedControlProps<T extends string> {
  items: readonly { id: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

export function SegmentedControl<T extends string>({
  items,
  value,
  onChange,
  className = '',
}: SegmentedControlProps<T>) {
  return (
    <div className={`flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800 ${className}`}>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onChange(item.id)}
          aria-pressed={value === item.id}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
            value === item.id
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

