import type { Meta, StoryObj } from '@storybook/react';
import {
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
} from '@broadsage/ui/tooltip';
import { Button } from '@broadsage/ui/button';

const meta: Meta<typeof Tooltip> = {
  title: 'Overlays/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Tooltip> = {
  render: () => (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Hover me</Button>
        </TooltipTrigger>
        <TooltipContent>Broadsage Rose-Crimson</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
};
