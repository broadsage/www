import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Dialog } from '@broadsage/ui/dialog';
import { Button } from '@broadsage/ui/button';

const meta: Meta<typeof Dialog> = {
  title: 'Overlays/Dialog',
  component: Dialog,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Dialog> = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open Dialog</Button>
        <Dialog
          open={open}
          onOpenChange={setOpen}
          title="Broadsage Portal"
          description="Confirm your workspace configuration."
        >
          <div className="flex justify-end gap-2 mt-4">
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={() => setOpen(false)}>Confirm</Button>
          </div>
        </Dialog>
      </>
    );
  },
};
