import type { Meta, StoryObj } from '@storybook/react';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@broadsage/ui/input-otp';

const meta: Meta<typeof InputOTP> = {
  title: 'Forms/InputOTP',
  component: InputOTP,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof InputOTP> = {
  render: () => (
    <InputOTP maxLength={6}>
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  ),
};
