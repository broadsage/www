import type { Meta, StoryObj } from '@storybook/react';
import { InputOTP } from '@broadsage/ui/input-otp';

const meta: Meta<typeof InputOTP> = {
  title: 'Forms/InputOTP',
  component: InputOTP,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof InputOTP> = {
  args: { length: 6 },
};
