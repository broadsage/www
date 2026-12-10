import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Sheet } from '@broadsage/ui/sheet';
import { Button } from '@broadsage/ui/button';

const meta: Meta<typeof Sheet> = {
  title: 'Overlays/Sheet',
  component: Sheet,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Sheet> = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant="outline" onClick={() => setOpen(true)}>Open Sheet</Button>
        <Sheet open={open} onOpenChange={setOpen} title="Portal Settings" description="Manage your Broadsage workspace.">
          <p className="text-sm opacity-80">Sheet content goes here.</p>
        </Sheet>
      </>
    );
  },
};
