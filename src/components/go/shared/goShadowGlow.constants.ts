export const GO_SHADOW_GLOW_CLASS = {
  large: '[filter:drop-shadow(0_0_5px_#7c3aed)_drop-shadow(0_0_16px_#6d28d9)]',
  small: '[filter:drop-shadow(0_0_3px_#7c3aed)_drop-shadow(0_0_8px_#6d28d9)]',
} as const

export const GO_SHADOW_FOG_BACKGROUND = [
  'radial-gradient(24% 20% at 22% 68%, #5b21b6b3, transparent)',
  'radial-gradient(32% 17% at 48% 78%, #4c1d95b3, transparent)',
  'radial-gradient(22% 22% at 78% 68%, #5b21b6b3, transparent)',
  'radial-gradient(22% 24% at 32% 38%, #7c3aed80, transparent)',
  'radial-gradient(24% 24% at 68% 34%, #6d28d980, transparent)',
  'radial-gradient(34% 30% at 50% 54%, #4c1d9580, transparent)',
].join(', ')
