import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Drawer } from '@broadsage/ui/drawer';
import { Button } from '@broadsage/ui/button';

const meta: Meta<typeof Drawer> = {
  title: 'Overlays/Drawer',
  component: Drawer,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Drawer> = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant="outline" onClick={() => setOpen(true)}>Open Drawer</Button>
        <Drawer open={open} onOpenChange={setOpen} title="Broadsage Drawer" description="Slide-up panel for mobile and portal actions.">
          <p className="text-sm opacity-80">Drawer content goes here.</p>
        </Drawer>
      </>
    );
  },
};
