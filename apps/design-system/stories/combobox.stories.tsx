import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Combobox } from '@broadsage/ui/combobox';

const meta: Meta<typeof Combobox> = {
  title: 'Forms/Combobox',
  component: Combobox,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Combobox> = {
  render: () => {
    const [val, setVal] = useState('brand');
    return (
      <Combobox
        value={val}
        onValueChange={setVal}
        options={[
          { label: 'Brand Portal', value: 'brand' },
          { label: 'Design System', value: 'ds' },
          { label: 'Docs Site', value: 'docs' },
        ]}
      />
    );
  },
};
