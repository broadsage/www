import type { Meta, StoryObj } from '@storybook/react';
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from '@broadsage/ui/resizable';

const meta: Meta<typeof ResizablePanelGroup> = {
  title: 'Layout/Resizable',
  component: ResizablePanelGroup,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof ResizablePanelGroup> = {
  render: () => (
    <ResizablePanelGroup orientation="horizontal" className="max-w-md rounded-lg border min-h-[140px]">
      <ResizablePanel defaultSize={35} className="p-4 text-sm font-medium">
        Sidebar
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={65} className="p-4 text-sm opacity-80">
        Main Content
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
};
