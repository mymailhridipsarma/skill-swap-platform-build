'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { Search, X, User, BookOpen } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { searchUsers, type User as UserType } from '@/lib/mock-data'
import { useAuth } from '@/lib/auth-context'
import { cn } from '@/lib/utils'

export function SearchBar() {
  const { user } = useAuth()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<UserType[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (query.length >= 2) {
      const searchResults = searchUsers(query, user?.id)
      setResults(searchResults.slice(0, 5))
      setIsOpen(true)
      setSelectedIndex(0)
    } else {
      setResults([])
      setIsOpen(false)
    }
  }, [query, user?.id])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen || results.length === 0) return

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        setSelectedIndex(prev => (prev + 1) % results.length)
        break
      case 'ArrowUp':
        e.preventDefault()
        setSelectedIndex(prev => (prev - 1 + results.length) % results.length)
        break
      case 'Enter':
        e.preventDefault()
        if (results[selectedIndex]) {
          window.location.href = `/profile/${results[selectedIndex].id}`
          setIsOpen(false)
          setQuery('')
        }
        break
      case 'Escape':
        setIsOpen(false)
        break
    }
  }

  const clearSearch = () => {
    setQuery('')
    setResults([])
    setIsOpen(false)
    inputRef.current?.focus()
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Expert':
        return 'bg-amber-500 hover:bg-amber-600'
      case 'Intermediate':
        return 'bg-blue-500 hover:bg-blue-600'
      default:
        return 'bg-muted-foreground'
    }
  }

  return (
    <div ref={containerRef} className="relative hidden lg:block">
      <div className="flex items-center gap-2 bg-muted rounded-lg px-3 py-2">
        <Search className="w-4 h-4 text-muted-foreground" />
        <Input
          ref={inputRef}
          type="text"
          placeholder="Search skills, users..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => query.length >= 2 && setIsOpen(true)}
          className="bg-transparent border-none shadow-none h-auto p-0 text-sm w-48 focus-visible:ring-0 placeholder:text-muted-foreground"
        />
        {query && (
          <button onClick={clearSearch} className="text-muted-foreground hover:text-foreground">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {isOpen && results.length > 0 && (
        <div className="absolute top-full mt-2 w-80 bg-background border rounded-lg shadow-lg overflow-hidden z-50">
          <div className="p-2 border-b">
            <p className="text-xs text-muted-foreground">
              {results.length} result{results.length !== 1 ? 's' : ''} for &quot;{query}&quot;
            </p>
          </div>
          <div className="max-h-[300px] overflow-y-auto">
            {results.map((result, index) => (
              <Link
                key={result.id}
                href={`/profile/${result.id}`}
                onClick={() => {
                  setIsOpen(false)
                  setQuery('')
                }}
              >
                <div
                  className={cn(
                    'flex items-center gap-3 p-3 hover:bg-muted/50 transition-colors cursor-pointer',
                    selectedIndex === index && 'bg-muted/50'
                  )}
                >
                  <img
                    src={result.avatar}
                    alt={result.name}
                    className="w-10 h-10 rounded-full"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-sm truncate">{result.name}</p>
                      <Badge className={cn('text-xs', getLevelColor(result.level))}>
                        {result.level}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground truncate">
                      {result.university}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      <BookOpen className="w-3 h-3 text-muted-foreground" />
                      <p className="text-xs text-muted-foreground truncate">
                        {result.skillsOffered.slice(0, 2).join(', ')}
                        {result.skillsOffered.length > 2 && ` +${result.skillsOffered.length - 2}`}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="p-2 border-t bg-muted/30">
            <p className="text-xs text-muted-foreground text-center">
              Press <kbd className="px-1.5 py-0.5 bg-muted rounded text-xs">Enter</kbd> to select or{' '}
              <kbd className="px-1.5 py-0.5 bg-muted rounded text-xs">Esc</kbd> to close
            </p>
          </div>
        </div>
      )}

      {isOpen && query.length >= 2 && results.length === 0 && (
        <div className="absolute top-full mt-2 w-80 bg-background border rounded-lg shadow-lg p-6 z-50">
          <div className="text-center">
            <User className="w-10 h-10 mx-auto text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground">No users found for &quot;{query}&quot;</p>
            <p className="text-xs text-muted-foreground mt-1">
              Try searching for skills like &quot;React&quot; or &quot;Python&quot;
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
