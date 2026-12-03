"use client"

import { memo, useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react"
import type { CSSProperties } from "react"
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from "framer-motion"
import type { MotionValue, PanInfo } from "framer-motion"

export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect

type UseMediaQueryOptions = {
  defaultValue?: boolean
  initializeWithValue?: boolean
}

const IS_SERVER = typeof window === "undefined"

export function useMediaQuery(
  query: string,
  {
    defaultValue = false,
    initializeWithValue = true,
  }: UseMediaQueryOptions = {}
): boolean {
  const getMatches = (mediaQuery: string): boolean => {
    if (IS_SERVER) {
      return defaultValue
    }
    return window.matchMedia(mediaQuery).matches
  }

  const [matches, setMatches] = useState<boolean>(() => {
    if (initializeWithValue) {
      return getMatches(query)
    }
    return defaultValue
  })

  useIsomorphicLayoutEffect(() => {
    const matchMedia = window.matchMedia(query)
    const handleChange = () => setMatches(getMatches(query))

    handleChange()
    matchMedia.addEventListener("change", handleChange)

    return () => {
      matchMedia.removeEventListener("change", handleChange)
    }
  }, [query])

  return matches
}

export type CarouselPhoto = {
  title: string
  url: string
  src: string
  alt?: string
  isReel?: boolean
}

const DEGREES_PER_SECOND = 5.5
const IMAGE_TRANSITION = { duration: 0.25, ease: [0.32, 0.72, 0, 1] as const }
const OVERLAY_TRANSITION = { duration: 0.3, ease: [0.32, 0.72, 0, 1] as const }

type CarouselRingProps = {
  photos: CarouselPhoto[]
  step: number
  active: number
  transform: MotionValue<string>
  reduced: boolean | null
  onSelect: (index: number, fromKeyboard: boolean) => void
}

const CarouselRing = memo(function CarouselRing({
  photos,
  step,
  active,
  transform,
  reduced,
  onSelect,
}: CarouselRingProps) {
  const count = photos.length

  return (
    <motion.ul className="instagram-ring" style={{ transform }}>
      {photos.map((photo, index) => {
        const isActive = index === active
        return (
          <li
            key={`${photo.url}-${index}`}
            className="instagram-slide"
            style={{ "--face-angle": `${index * step}deg` } as CSSProperties}
          >
            <button
              type="button"
              className="instagram-card"
              data-active={isActive ? "true" : "false"}
              tabIndex={isActive ? 0 : -1}
              aria-label={`Ampliar ${photo.title}, publicação ${index + 1} de ${count}`}
              onClick={(event) => onSelect(index, event.detail === 0)}
            >
              <span className="instagram-image">
                <motion.img
                  src={photo.src}
                  alt={photo.alt ?? ""}
                  draggable={false}
                  loading="lazy"
                  decoding="async"
                  initial={reduced ? false : { filter: "blur(4px)" }}
                  animate={{ filter: "blur(0px)", transitionEnd: { filter: "none" } }}
                  transition={IMAGE_TRANSITION}
                />
                {photo.isReel && (
                  <span className="instagram-reel" aria-hidden="true">
                    Reel
                  </span>
                )}
              </span>
              <span className="instagram-card-caption">
                <span className="instagram-card-title">{photo.title}</span>
                <span aria-hidden="true" className="instagram-expand">
                  +
                </span>
              </span>
            </button>
          </li>
        )
      })}
    </motion.ul>
  )
})

export function ThreeDPhotoCarousel({ photos = [] }: { photos?: CarouselPhoto[] }) {
  const track = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const animation = useRef<ReturnType<typeof animate> | null>(null)
  const dragStart = useRef(0)
  const suppressClick = useRef(false)

  const trackId = useId()
  const titleId = useId()

  const isSmallScreen = useMediaQuery("(max-width: 640px)")
  const dragSensitivity = isSmallScreen ? 0.22 : 0.13

  const count = photos.length
  const step = 360 / Math.max(1, count)
  const radiusScale = count > 2 ? 0.54 / Math.tan(Math.PI / count) : 0.65

  const rotation = useMotionValue(0)
  const transform = useTransform(
    rotation,
    (angle) => `translateZ(calc(-1 * var(--carousel-radius))) rotateY(${angle}deg)`
  )

  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [inView, setInView] = useState(false)

  const selected = selectedIndex !== null ? photos[selectedIndex] ?? null : null

  useMotionValueEvent(rotation, "change", (angle) => {
    if (!count) return
    const index = Math.round(-angle / step)
    setActive(((index % count) + count) % count)
  })

  useEffect(() => {
    if (!track.current) return
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.intersectionRatio >= 0.25),
      { threshold: 0.25 }
    )
    observer.observe(track.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (
      !inView ||
      count < 2 ||
      paused ||
      hovered ||
      focused ||
      dragging ||
      selectedIndex !== null ||
      reduced
    ) {
      return
    }

    animation.current?.stop()
    let frame: number
    let previous: number | undefined

    function rotate(time: number) {
      if (previous !== undefined) {
        const elapsed = Math.min(time - previous, 40) / 1000
        rotation.set(rotation.get() - elapsed * DEGREES_PER_SECOND)
      }
      previous = time
      frame = requestAnimationFrame(rotate)
    }

    frame = requestAnimationFrame(rotate)
    return () => cancelAnimationFrame(frame)
  }, [count, dragging, focused, hovered, inView, paused, reduced, rotation, selectedIndex])

  useEffect(() => () => animation.current?.stop(), [])

  useEffect(() => {
    if (selectedIndex === null) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeButtonRef.current?.focus({ preventScroll: true })

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedIndex(null)
      } else if (count > 1 && event.key === "ArrowLeft") {
        event.preventDefault()
        setSelectedIndex((current) =>
          current === null ? null : (current - 1 + count) % count
        )
      } else if (count > 1 && event.key === "ArrowRight") {
        event.preventDefault()
        setSelectedIndex((current) =>
          current === null ? null : (current + 1) % count
        )
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [count, selectedIndex])

  const rotateTo = useCallback(
    (angle: number) => {
      animation.current?.stop()
      if (reduced) {
        rotation.set(angle)
      } else {
        animation.current = animate(rotation, angle, {
          type: "spring",
          stiffness: 155,
          damping: 28,
        })
      }
    },
    [reduced, rotation]
  )

  const move = useCallback(
    (direction: number) => {
      setPaused(true)
      rotateTo((Math.round(rotation.get() / step) - direction) * step)
    },
    [rotateTo, rotation, step]
  )

  const handleSelect = useCallback((index: number, fromKeyboard: boolean) => {
    if (fromKeyboard || !suppressClick.current) {
      animation.current?.stop()
      setSelectedIndex(index)
    }
  }, [])

  function startDrag() {
    animation.current?.stop()
    dragStart.current = rotation.get()
    setDragging(true)
  }

  function pan({ offset }: PanInfo) {
    if (Math.abs(offset.x) > 5) {
      suppressClick.current = true
      setPaused(true)
    }
    rotation.set(dragStart.current + offset.x * dragSensitivity)
  }

  function endDrag({ velocity }: PanInfo) {
    setDragging(false)
    const momentum = Math.max(
      -step * 2,
      Math.min(step * 2, velocity.x * dragSensitivity * 0.14)
    )
    rotateTo(Math.round((rotation.get() + momentum) / step) * step)
  }

  if (!count) return null

  return (
    <div className="instagram-carousel">
      {count > 1 && (
        <div
          className="instagram-controls"
          role="group"
          aria-label="Controles das publicações"
        >
          <button
            type="button"
            className="instagram-control-btn"
            aria-label="Publicação anterior"
            aria-controls={trackId}
            onClick={() => move(-1)}
          >
            <span aria-hidden="true">‹</span>
          </button>
          <span className="instagram-position" aria-live="polite">
            {active + 1} / {count}
          </span>
          <button
            type="button"
            className="instagram-control-btn"
            aria-label="Próxima publicação"
            aria-controls={trackId}
            onClick={() => move(1)}
          >
            <span aria-hidden="true">›</span>
          </button>
          {!reduced && (
            <button
              type="button"
              className="instagram-play"
              aria-controls={trackId}
              aria-pressed={paused}
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? "Reproduzir" : "Pausar"}
            </button>
          )}
        </div>
      )}

      <motion.div
        ref={track}
        id={trackId}
        className="instagram-track"
        data-dragging={dragging ? "true" : "false"}
        role="region"
        aria-roledescription="carrossel 3D"
        aria-label="Publicações selecionadas do Instagram. Arraste ou use as setas para girar."
        tabIndex={0}
        style={{ "--radius-scale": radiusScale } as CSSProperties}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setFocused(false)
          }
        }}
        onPointerDownCapture={() => {
          suppressClick.current = false
        }}
        onPanStart={count > 1 ? startDrag : undefined}
        onPan={count > 1 ? (_, info) => pan(info) : undefined}
        onPanEnd={count > 1 ? (_, info) => endDrag(info) : undefined}
        onKeyDown={(event) => {
          if (
            count < 2 ||
            (event.key !== "ArrowLeft" && event.key !== "ArrowRight")
          ) {
            return
          }
          event.preventDefault()
          if (event.target !== event.currentTarget) {
            event.currentTarget.focus({ preventScroll: true })
          }
          move(event.key === "ArrowRight" ? 1 : -1)
        }}
      >
        <div className="instagram-perspective">
          <CarouselRing
            photos={photos}
            step={step}
            active={active}
            transform={transform}
            reduced={reduced}
            onSelect={handleSelect}
          />
        </div>
      </motion.div>

      <AnimatePresence>
        {selected && selectedIndex !== null && (
          <motion.div
            key="instagram-lightbox-overlay"
            className="instagram-lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={reduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0 }}
            transition={OVERLAY_TRANSITION}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setSelectedIndex(null)
              }
            }}
          >
            <motion.div
              className="instagram-lightbox-card"
              initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
              transition={OVERLAY_TRANSITION}
            >
              <div className="dialog-heading">
                <h3 id={titleId}>{selected.title}</h3>
                <button
                  ref={closeButtonRef}
                  className="close-dialog"
                  type="button"
                  aria-label="Fechar publicação"
                  onClick={() => setSelectedIndex(null)}
                >
                  ×
                </button>
              </div>
              <div className="instagram-lightbox-media">
                <img
                  className="lightbox-image"
                  src={selected.src}
                  alt={selected.alt || selected.title}
                />
              </div>
              <div className="lightbox-controls">
                {count > 1 ? (
                  <button
                    className="text-link"
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex - 1 + count) % count)
                    }
                  >
                    Anterior
                  </button>
                ) : (
                  <span />
                )}
                <a
                  className="text-link"
                  href={selected.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver publicação no Instagram
                </a>
                {count > 1 ? (
                  <button
                    className="text-link"
                    type="button"
                    onClick={() => setSelectedIndex((selectedIndex + 1) % count)}
                  >
                    Próxima
                  </button>
                ) : (
                  <span />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
