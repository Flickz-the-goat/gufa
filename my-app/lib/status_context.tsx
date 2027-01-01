'use client'
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  ReactNode,
} from 'react'
import { apiUrl } from '@/lib/api-url'
import type { Book } from '@/lib/books/types'

export interface ReadingStatus {
  book_id: number
  book_name?: string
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

  // Resolve names for both legacy history and books opened directly in the reader.
  const unnamedBookIds = Object.values(status)
    .filter(entry => !entry.book_name)
    .map(entry => entry.book_id)
    .join(',')

  useEffect(() => {
    if (!unnamedBookIds) return
    const controller = new AbortController()

    async function fillBookNames() {
      try {
        const response = await fetch(apiUrl('/books'), { signal: controller.signal })
        if (!response.ok) return
        const { books }: { books: Book[] } = await response.json()
        if (controller.signal.aborted) return

        setStatus(prev => {
          const updated = { ...prev }
          for (const book of books) {
            const entry = prev[book.id]
            if (entry && !entry.book_name && book.name) {
              updated[book.id] = { ...entry, book_name: book.name }
            }
          }
          return updated
        })
      } catch (error) {
        if (!controller.signal.aborted) console.error('Failed to load book names:', error)
      }
    }

    void fillBookNames()
    return () => controller.abort()
  }, [unnamedBookIds])

  // Update existing book entry or insert a new one
  const updateStatus = useCallback((entry: ReadingStatus) => {
    setStatus(prev => ({
      ...prev,
      [entry.book_id]: { ...prev[entry.book_id], ...entry },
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

