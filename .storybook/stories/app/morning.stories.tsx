import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import Morning from '../../../src/services/app/page/morning'

const meta = {
  id: 'app-morning',
  title: '사용자/아침 산책',
  component: Morning,
  parameters: { nextjs: { navigation: { pathname: '/morning' } } },
} satisfies Meta<typeof Morning>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
