import { useMemo, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { icons } from 'lucide-react';
import { Input } from '@broadsage/ui/input';
import { useClipboard } from '@broadsage/ui/use-clipboard';

const ALL_ICONS = Object.entries(icons);

function IconsOverviewView() {
  const [query, setQuery] = useState('');
  const { copiedKey, copy } = useClipboard();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matches = q
      ? ALL_ICONS.filter(([name]) => name.toLowerCase().includes(q))
      : ALL_ICONS;
    return matches.slice(0, 120);
  }, [query]);

  return (
    <div className="space-y-6 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Search ${ALL_ICONS.length} Lucide icons...`}
          className="max-w-sm"
        />
        <span className="text-xs font-mono opacity-60">
          Showing {filtered.length} of {ALL_ICONS.length} icons · Click to copy
        </span>
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm opacity-60 py-8 text-center">
          No icons matching &ldquo;{query}&rdquo;.
        </p>
      ) : (
        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-9 xl:grid-cols-10 gap-3">
          {filtered.map(([name, Icon]) => {
            const isCopied = copiedKey === name;
            return (
              <button
                key={name}
                type="button"
                onClick={() => copy(`<${name} className="h-4 w-4" />`, name)}
                title={`Copy <${name} />`}
                className="flex flex-col items-center justify-center gap-2 rounded-xl border border-black/10 dark:border-white/10 p-4 bg-white dark:bg-[#1C1C21] hover:border-[#E11D48]/50 transition-colors cursor-pointer"
              >
                <Icon className="h-5 w-5 text-[#E11D48]" />
                <span className="text-[11px] font-mono opacity-75 truncate max-w-full">
                  {isCopied ? 'Copied!' : name}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

const meta: Meta = {
  title: 'Iconography/Icon',
  component: IconsOverviewView,
};

export default meta;
export const IconsOverview: StoryObj = {};
