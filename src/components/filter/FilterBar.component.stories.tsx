import type { Meta, StoryObj } from '@storybook/nextjs'

import IntentLink from '~/components/link/IntentLink.component'

import FilterBar from './FilterBar.component'

const meta = {
  title: 'Organisms/FilterBar',
  component: FilterBar,
  parameters: {
    layout: 'fullscreen',
    nextjs: {
      appDirectory: true,
      navigation: { pathname: '/list' },
    },
    docs: {
      description: {
        component: [
          '도감 타입 필터 바 (organism). TypeChip(18종) 가로 스크롤 + 필터 버튼 + 초기화 버튼 + FilterModal(organism)을 조립하고, 타입 필터 URL 쿼리 동기화를 담당한다.',
          '',
          '데/모 2벌(레이아웃이 크게 다름)을 CSS 반응형 단일로 통합. 모바일 퍼스트 — base는 칩 스크롤 줄 + 하단 액션 바, 데스크톱(desktop:)은 한 줄 정렬이다. 타입은 최대 2개까지 선택(그 이상은 미선택 항목 잠금).',
          '',
          '필터 버튼을 누르면 FilterModal이 열립니다. viewport를 Mobile/Desktop으로 바꿔 반응형을 확인하세요.',
          '',
          '`appliedFiltersAction`을 넘기면 적용된 필터 칩 줄 오른쪽 끝에 표시한다. 칩 줄이 있을 때만 보인다(도감 목록은 타입 하나를 고르면 그 타입의 상성 페이지 링크를 넘긴다).',
        ].join('\n'),
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof FilterBar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const TwoTypesSelected: Story = {
  parameters: {
    nextjs: {
      navigation: {
        pathname: '/list',
        query: { type: 'FIRE,WATER' },
      },
    },
  },
}

export const WithAppliedFiltersAction: Story = {
  args: {
    appliedFiltersAction: (
      <IntentLink
        href="/type-effectiveness/psychic"
        className="inline-block h-7 whitespace-nowrap px-2 text-aligned-md text-xs font-medium text-primary-4 hover:underline desktop:text-sm"
      >
        에스퍼 약점·상성 보기 <span aria-hidden="true">→</span>
      </IntentLink>
    ),
  },
  parameters: {
    nextjs: {
      navigation: { pathname: '/list', query: { type: 'PSYCHIC' } },
    },
  },
}

export const Mobile: Story = {
  parameters: {
    nextjs: {
      navigation: { pathname: '/list', query: { type: 'GRASS' } },
    },
    viewport: { defaultViewport: 'mobile' },
  },
}
