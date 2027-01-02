'use client'

import { useCallback, useId, useRef, useState } from 'react'

import { useOutSideClick } from '~/hooks/useOutSideClick'

interface InfoTipProps {
  text: string
  buttonLabel: string
  /** 버튼과 문구를 감싸는 요소의 위치 클래스 */
  className: string
  /** 문구의 위치와 폭 클래스. 위치의 기준은 가장 가까운 positioned 조상이다 */
  tipClassName: string
}

const InfoTip = ({
  text,
  buttonLabel,
  className,
  tipClassName,
}: InfoTipProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useRef<HTMLSpanElement>(null)
  const tipId = useId()

  const handleClose = useCallback(() => {
    setIsOpen(false)
  }, [])

  useOutSideClick({
    ref: rootRef,
    onOutsideClick: handleClose,
    isActive: isOpen,
  })

  const handleClickToggle = () => {
    setIsOpen((prev) => !prev)
  }

  return (
    <span ref={rootRef} className={className}>
      <button
        type="button"
        aria-label={buttonLabel}
        aria-expanded={isOpen}
        aria-describedby={tipId}
        onClick={handleClickToggle}
        className="flex h-11 w-11 items-center justify-center rounded-full text-primary-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-1 desktop:h-8 desktop:w-8"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <circle cx="8" cy="8" r="6.75" />
          <path d="M8 7.25v4" strokeLinecap="round" />
          <circle cx="8" cy="4.75" r="0.75" fill="currentColor" stroke="none" />
        </svg>
      </button>
      <span
        id={tipId}
        hidden={!isOpen}
        className={`${tipClassName} rounded-lg bg-primary-1 px-3 py-2 text-left text-xs font-medium text-primary-4`}
      >
        {text}
      </span>
    </span>
  )
}

export default InfoTip
