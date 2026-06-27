import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Atom from './Atom'
import './PageLoader.css'

/**
 * PageLoader — shows Atom loader on every route change
 * Sits inside BrowserRouter so it can use useLocation
 */
export default function PageLoader({ children }) {
  const location = useLocation()
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => setLoading(false), 700)
    return () => clearTimeout(timer)
  }, [location.pathname])

  return (
    <>
      {loading && (
        <div className="page-loader-overlay" aria-live="polite">
          <div className="page-loader-box">
            <Atom
              color={['#32cd32', '#327fcd', '#cd32cd', '#cd8032']}
              size={130}
              speed={1.2}
            />
            <p className="page-loader-text">Loading...</p>
          </div>
        </div>
      )}
      {children}
    </>
  )
}
