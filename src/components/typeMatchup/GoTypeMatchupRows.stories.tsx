import type { Meta, StoryObj } from '@storybook/nextjs'

import { PokemonType } from '~/graphql/typeGenerated'
import {
  calculateGoAttack,
  calculateGoDefense,
} from '~/modules/goTypeEffectiveness.module'

import GoTypeMatchupRows from './GoTypeMatchupRows.component'

const meta = {
  title: 'Components/GoTypeMatchupRows',
  component: GoTypeMatchupRows,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          '포켓몬고 배율 행 (DS). 배율별로 타입을 묶고 본편 배율을 괄호로 병기한다. 빈 배율 행은 만들지 않는다.',
          '',
          '타입 칩은 해당 타입 상세로 이동하는 링크이고, 본편에서 무효였던 타입에는 "본편 무효" 텍스트를 붙여 색 없이도 구분되게 한다.',
        ].join('\n'),
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="rounded-2xl bg-primary-4 p-4">
        <Story />
      </div>
    ),
  ],
  tags: ['autodocs'],
} satisfies Meta<typeof GoTypeMatchupRows>

export default meta
type Story = StoryObj<typeof meta>

export const Defense: Story = {
  args: {
    title: '포켓몬고에서 에스퍼 타입이 받는 데미지',
    groups: calculateGoDefense([PokemonType.PSYCHIC]),
  },
}

export const AttackWithImmunity: Story = {
  args: {
    title: '포켓몬고에서 드래곤 타입이 주는 데미지',
    groups: calculateGoAttack(PokemonType.DRAGON),
  },
}

export const DualType: Story = {
  args: {
    title: '포켓몬고에서 고스트/강철 타입이 받는 데미지',
    groups: calculateGoDefense([PokemonType.GHOST, PokemonType.STEEL]),
  },
}
