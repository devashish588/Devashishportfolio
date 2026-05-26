"use client"

import { useEffect, useState, useRef } from "react"

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const ringRef = useRef({ x: 0, y: 0 })
  const animationRef = useRef<number>(0)

  useEffect(() => {
    let mouseX = 0
    let mouseY = 0

    const updatePosition = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      setPosition({ x: mouseX, y: mouseY })
      setIsVisible(true)
    }

    const handleMouseDown = () => setIsClicking(true)
    const handleMouseUp = () => setIsClicking(false)
    const handleMouseLeave = () => setIsVisible(false)
    const handleMouseEnter = () => setIsVisible(true)

    // Smooth ring animation
    const animateRing = () => {
      ringRef.current.x += (mouseX - ringRef.current.x) * 0.15
      ringRef.current.y += (mouseY - ringRef.current.y) * 0.15
      animationRef.current = requestAnimationFrame(animateRing)
    }

    // Add hover detection to interactive elements
    const addHoverListeners = () => {
      const elements = document.querySelectorAll('a, button, [role="button"], input, textarea, select')
      elements.forEach((el) => {
        el.addEventListener("mouseenter", () => setIsHovering(true))
        el.addEventListener("mouseleave", () => setIsHovering(false))
      })
    }

    document.addEventListener("mousemove", updatePosition)
    document.addEventListener("mousedown", handleMouseDown)
    document.addEventListener("mouseup", handleMouseUp)
    document.addEventListener("mouseleave", handleMouseLeave)
    document.addEventListener("mouseenter", handleMouseEnter)

    addHoverListeners()
    animationRef.current = requestAnimationFrame(animateRing)

    // Re-add listeners when DOM changes
    const observer = new MutationObserver(addHoverListeners)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      document.removeEventListener("mousemove", updatePosition)
      document.removeEventListener("mousedown", handleMouseDown)
      document.removeEventListener("mouseup", handleMouseUp)
      document.removeEventListener("mouseleave", handleMouseLeave)
      document.removeEventListener("mouseenter", handleMouseEnter)
      cancelAnimationFrame(animationRef.current)
      observer.disconnect()
    }
  }, [])

  if (!isVisible) return null

  return (
    <>
      {/* Dot (follows instantly) */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
        style={{
          transform: `translate(${position.x - 4}px, ${position.y - 4}px)`,
        }}
      >
        <div
          className={`rounded-full bg-white transition-all duration-100 ${
            isClicking ? "w-2 h-2" : "w-2 h-2"
          }`}
        />
      </div>

      {/* Ring (follows with spring) */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-[9998] mix-blend-difference"
        style={{
          transform: `translate(${position.x - (isHovering ? 24 : 16)}px, ${position.y - (isHovering ? 24 : 16)}px)`,
          transition: "transform 0.15s ease-out, width 0.2s ease, height 0.2s ease",
        }}
      >
        <div
          className={`rounded-full border border-white/50 transition-all duration-200 ${
            isHovering
              ? "w-12 h-12 border-white/80"
              : isClicking
              ? "w-6 h-6 border-white/30"
              : "w-8 h-8"
          }`}
        />
      </div>
    </>
  )
}
