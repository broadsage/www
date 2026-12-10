import type { Meta, StoryObj } from '@storybook/react';
import { AppShell } from '@broadsage/ui/app-shell';
import BroadsageEmblem from '@broadsage/ui/broadsage-emblem';

const meta: Meta<typeof AppShell> = {
  title: 'Layout/AppShell',
  component: AppShell,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof AppShell> = {
  render: () => (
    <AppShell
      className="min-h-[260px] border border-black/10 dark:border-white/10 rounded-xl overflow-hidden"
      header={
        <div className="px-4 h-12 flex items-center gap-2 font-semibold text-sm">
          <BroadsageEmblem size={20} /> Broadsage Portal
        </div>
      }
      sidebar={
        <div className="space-y-2 text-sm">
          <div className="font-medium text-[#E11D48]">Overview</div>
          <div className="opacity-70">Projects</div>
          <div className="opacity-70">Settings</div>
        </div>
      }
    >
      <p className="text-sm opacity-80">Main portal workspace content.</p>
    </AppShell>
  ),
};
