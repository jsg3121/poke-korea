'use client'

import { createContext, ReactNode, useContext, useState } from 'react'

export type GameMode = 'main' | 'go'

interface GameModeProviderProps {
  children: ReactNode
}

interface GameModeContextValue {
  mode: GameMode
  setMode: (mode: GameMode) => void
}

const GameModeContext = createContext<GameModeContextValue | null>(null)

const GameModeProvider = ({ children }: GameModeProviderProps) => {
  const [mode, setMode] = useState<GameMode>('main')

  return (
    <GameModeContext.Provider value={{ mode, setMode }}>
      {children}
    </GameModeContext.Provider>
  )
}

export const useGameMode = () => {
  const context = useContext(GameModeContext)
  if (!context) {
    throw new Error('useGameMode는 GameModeProvider 안에서만 쓸 수 있습니다')
  }
  return context
}

export { GameModeProvider }
