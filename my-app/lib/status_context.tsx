'use client'
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  ReactNode,
} from 'react'

export interface ReadingStatus {
  book_id: number
  page_num: number
  endpoint: string
}

type StatusDictionary = Record<number, ReadingStatus>

interface StatusContextType {
  status: StatusDictionary
  updateStatus: (entry: ReadingStatus) => void
  deleteStatus: (book_id: number) => void
}

const STORAGE_KEY = 'reading_status'

const StatusContext = createContext<StatusContextType | undefined>(undefined)

export function StatusProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<StatusDictionary>({})
  const [loaded, setLoaded] = useState(false)

  // Load saved progress on mount
  useEffect(() => {
    const init = async () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)

      if (saved) {
        setStatus(JSON.parse(saved))
      }
    } catch (error) {
      console.error('Failed to load reading status:', error)
    } finally {
      setLoaded(true)
    }
    }
    init()
  }, [])

  // Persist changes to local storage
  useEffect(() => {
    if (!loaded) return

    localStorage.setItem(STORAGE_KEY, JSON.stringify(status))
  }, [status, loaded])

  // Update existing book entry or insert a new one
  const updateStatus = useCallback((entry: ReadingStatus) => {
    setStatus(prev => ({
      ...prev,
      [entry.book_id]: entry,
    }))
  }, [])

  // Delete a book's reading progress
  const deleteStatus = useCallback((book_id: number) => {
    setStatus(prev => {
      const updated = { ...prev }
      delete updated[book_id]
      return updated
    })
  }, [])

  return (
    <StatusContext.Provider
      value={{
        status,
        updateStatus,
        deleteStatus,
      }}
    >
      {children}
    </StatusContext.Provider>
  )
}

export function useStatus() {
  const context = useContext(StatusContext)

  if (!context) {
    throw new Error('useStatus must be used within a StatusProvider')
  }

  return context
}

