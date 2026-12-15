import type { Meta, StoryObj } from '@storybook/react';
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from '@broadsage/ui/collapsible';
import { Button } from '@broadsage/ui/button';

const meta: Meta<typeof Collapsible> = {
  title: 'Layout/Collapsible',
  component: Collapsible,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Collapsible> = {
  render: () => (
    <Collapsible defaultOpen className="max-w-md space-y-2">
      <CollapsibleTrigger asChild>
        <Button variant="outline" className="w-full justify-between">
          Advanced Options
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="rounded-lg border p-4 text-sm opacity-80">
        Configure custom Broadsage portal domains and tokens.
      </CollapsibleContent>
    </Collapsible>
  ),
};
