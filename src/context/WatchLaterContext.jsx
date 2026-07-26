import { createContext, useEffect, useState } from 'react'

export const WatchLaterContext = createContext()

const STORAGE_KEY = 'nxtflix_watch_later'

export const WatchLaterProvider = ({ children }) => {
  const [watchLater, setWatchLater] = useState(() => {
    const savedData = localStorage.getItem(STORAGE_KEY)

    return savedData ? JSON.parse(savedData) : []
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(watchLater))
  }, [watchLater])

  const isInWatchLater = id =>
    watchLater.some(movie => movie.id === id)

  const toggleWatchLater = movie => {
    if (isInWatchLater(movie.id)) {
      setWatchLater(prev =>
        prev.filter(item => item.id !== movie.id),
      )
    } else {
      setWatchLater(prev => [...prev, movie])
    }
  }

  return (
    <WatchLaterContext.Provider
      value={{
        watchLater,
        toggleWatchLater,
        isInWatchLater,
      }}
    >
      {children}
    </WatchLaterContext.Provider>
  )
}