import type { Meta, StoryObj } from '@storybook/react';
import { Tooltip } from '@broadsage/ui/tooltip';
import { Button } from '@broadsage/ui/button';

const meta: Meta<typeof Tooltip> = {
  title: 'Overlays/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Tooltip> = {
  render: () => (
    <div className="pt-8">
      <Tooltip content="Broadsage Rose-Crimson">
        <Button variant="outline">Hover me</Button>
      </Tooltip>
    </div>
  ),
};
