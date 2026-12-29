import { GoRaidEntry } from '~/components/go/raid/goRaidEntry.types'

/** 문장에 쓸 이름을 만든다. 그림자면 앞에 "그림자"를 붙인다. */
export const getGoRaidEntryLabel = ({ name, isShadow }: GoRaidEntry): string =>
  isShadow ? `그림자 ${name}` : name
