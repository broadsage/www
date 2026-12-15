import type { Meta, StoryObj } from '@storybook/react';
import { ChartContainer, type ChartConfig } from '@broadsage/ui/chart';

const chartConfig = {
  users: { label: 'Active Users', color: '#E11D48' },
} satisfies ChartConfig;

const meta: Meta<typeof ChartContainer> = {
  title: 'Data Display/Chart',
  component: ChartContainer,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof ChartContainer> = {
  render: () => (
    <ChartContainer config={chartConfig} className="min-h-[200px] max-w-md rounded-xl border p-4">
      <div className="flex items-end gap-3 h-40 pt-4">
        {[40, 65, 52, 88, 74].map((val, idx) => (
          <div
            key={idx}
            className="flex-1 rounded-t-md bg-[#E11D48]"
            style={{ height: `${val}%` }}
          />
        ))}
      </div>
    </ChartContainer>
  ),
};
