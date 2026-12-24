import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import RoomDetail from '../../../src/services/app/page/room'

const meta = {
  id: 'app-room',
  title: '사용자/오두막 상세',
  component: RoomDetail,
  parameters: { nextjs: { navigation: { pathname: '/rooms/creek', segments: [['slug', 'creek']] } } },
} satisfies Meta<typeof RoomDetail>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Missing: Story = {
  name: '없는 오두막',
  parameters: { nextjs: { navigation: { pathname: '/rooms/none', segments: [['slug', 'none']] } } },
}
