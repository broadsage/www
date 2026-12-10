import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Calendar } from '@broadsage/ui/calendar';

const meta: Meta<typeof Calendar> = {
  title: 'Forms/Calendar',
  component: Calendar,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Calendar> = {
  render: () => {
    const [date, setDate] = useState<Date | undefined>(new Date());
    return <Calendar selected={date} onSelect={setDate} />;
  },
};
