import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { AlertDialog } from '@broadsage/ui/alert-dialog';
import { Button } from '@broadsage/ui/button';

const meta: Meta<typeof AlertDialog> = {
  title: 'Overlays/AlertDialog',
  component: AlertDialog,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof AlertDialog> = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>Delete Project</Button>
        <AlertDialog
          open={open}
          onOpenChange={setOpen}
          title="Are you sure?"
          description="This action cannot be undone."
          confirmLabel="Delete"
        />
      </>
    );
  },
};
