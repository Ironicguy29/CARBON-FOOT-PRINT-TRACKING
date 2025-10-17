import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from 'react'

export function usePersistentState<T>(
  key: string,
  initialValue: () => T,
): [T, Dispatch<SetStateAction<T>>] {
  const isHydrated = useRef(false)
  const [state, setState] = useState<T>(() => {
    if (typeof window === 'undefined') {
      return initialValue()
    }

    try {
      const stored = window.localStorage.getItem(key)
      if (!stored) return initialValue()
      return JSON.parse(stored) as T
    } catch (error) {
      console.warn('Failed to parse localStorage payload', error)
      return initialValue()
    }
  })

  useEffect(() => {
    if (!isHydrated.current) {
      isHydrated.current = true
      return
    }

    try {
      window.localStorage.setItem(key, JSON.stringify(state))
    } catch (error) {
      console.warn('Failed to persist localStorage payload', error)
    }
  }, [key, state])

  return [state, setState]
}
