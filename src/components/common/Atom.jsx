import { useEffect, useRef } from 'react'
import './Atom.css'

/**
 * Atom Loader Component
 * @param {string[]} color - Array of 4 colors for the orbiting electrons
 * @param {number} size - Size of the atom in px (default: 120)
 * @param {number} speed - Animation speed multiplier (default: 1)
 */
export default function Atom({ color = ['#32cd32', '#327fcd', '#cd32cd', '#cd8032'], size = 120, speed = 1 }) {
  const colors = [...color, ...color].slice(0, 4) // ensure exactly 4

  const electronSize = size * 0.1
  const nucleusSize = size * 0.18

  return (
    <div
      className="atom-loader"
      style={{ width: size, height: size }}
      aria-label="Loading..."
      role="status"
    >
      {/* Nucleus */}
      <div
        className="atom-nucleus"
        style={{
          width: nucleusSize,
          height: nucleusSize,
          background: `radial-gradient(circle at 35% 35%, ${colors[0]}, ${colors[1]})`,
          boxShadow: `0 0 ${nucleusSize * 0.8}px ${colors[0]}99, 0 0 ${nucleusSize * 1.5}px ${colors[1]}66`,
        }}
      />

      {/* Orbit 1 - horizontal tilt */}
      <div
        className="atom-orbit orbit-1"
        style={{
          width: size * 0.9,
          height: size * 0.35,
          animationDuration: `${2.4 / speed}s`,
          borderColor: `${colors[0]}55`,
        }}
      >
        <div
          className="atom-electron"
          style={{
            width: electronSize,
            height: electronSize,
            background: colors[0],
            boxShadow: `0 0 ${electronSize * 1.5}px ${colors[0]}, 0 0 ${electronSize * 3}px ${colors[0]}88`,
          }}
        />
      </div>

      {/* Orbit 2 - 60deg tilt */}
      <div
        className="atom-orbit orbit-2"
        style={{
          width: size * 0.9,
          height: size * 0.35,
          animationDuration: `${2.0 / speed}s`,
          borderColor: `${colors[1]}55`,
        }}
      >
        <div
          className="atom-electron"
          style={{
            width: electronSize,
            height: electronSize,
            background: colors[1],
            boxShadow: `0 0 ${electronSize * 1.5}px ${colors[1]}, 0 0 ${electronSize * 3}px ${colors[1]}88`,
          }}
        />
      </div>

      {/* Orbit 3 - 120deg tilt */}
      <div
        className="atom-orbit orbit-3"
        style={{
          width: size * 0.9,
          height: size * 0.35,
          animationDuration: `${2.8 / speed}s`,
          borderColor: `${colors[2]}55`,
        }}
      >
        <div
          className="atom-electron"
          style={{
            width: electronSize,
            height: electronSize,
            background: colors[2],
            boxShadow: `0 0 ${electronSize * 1.5}px ${colors[2]}, 0 0 ${electronSize * 3}px ${colors[2]}88`,
          }}
        />
      </div>

      {/* Orbit 4 - 160deg tilt */}
      <div
        className="atom-orbit orbit-4"
        style={{
          width: size * 0.9,
          height: size * 0.35,
          animationDuration: `${1.8 / speed}s`,
          borderColor: `${colors[3]}55`,
        }}
      >
        <div
          className="atom-electron"
          style={{
            width: electronSize,
            height: electronSize,
            background: colors[3],
            boxShadow: `0 0 ${electronSize * 1.5}px ${colors[3]}, 0 0 ${electronSize * 3}px ${colors[3]}88`,
          }}
        />
      </div>
    </div>
  )
}
