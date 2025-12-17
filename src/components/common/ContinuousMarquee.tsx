"use client";

import * as React from "react";

export type ContinuousMarqueeItem = React.ReactNode;

export interface ContinuousMarqueeProps {
  items: ContinuousMarqueeItem[];
  /**
   * Speed in pixels per second (default: 50)
   */
  speed?: number;
  /**
   * left = content moves left (default). right = content moves right.
   */
  direction?: "left" | "right";
  /**
   * Gap between items in pixels
   */
  gap?: number | string;
  /**
   * Whether to play or pause the marquee
   */
  play?: boolean;
  /**
   * Whether to pause the marquee when hovered
   */
  pauseOnHover?: boolean;
  /**
   * Whether to pause the marquee when clicked
   */
  pauseOnClick?: boolean;
  /**
   * Whether to show gradient on edges
   */
  gradient?: boolean;
  /**
   * Gradient color (CSS color)
   */
  gradientColor?: string;
  /**
   * Gradient width on each side
   */
  gradientWidth?: number | string;
  /**
   * Duration to delay the animation after render, in seconds
   */
  delay?: number;
  /**
   * The number of times the marquee should loop (0 = infinite)
   */
  loop?: number;
  /**
   * Callback when marquee finishes all loops
   */
  onFinish?: () => void;
  /**
   * Callback when marquee completes one cycle
   */
  onCycleComplete?: () => void;
  className?: string;
  trackClassName?: string;
  itemClassName?: string;
  ariaLabel?: string;
}

export default function ContinuousMarquee({
  items,
  speed = 50,
  direction = "left",
  gap = 24,
  play = true,
  pauseOnHover = false,
  pauseOnClick = false,
  gradient = false,
  gradientColor = "white",
  gradientWidth = 200,
  delay = 0,
  loop = 0,
  onFinish,
  onCycleComplete,
  className,
  trackClassName,
  itemClassName,
  ariaLabel = "Marquee",
}: ContinuousMarqueeProps) {
  const [containerWidth, setContainerWidth] = React.useState(0);
  const [marqueeWidth, setMarqueeWidth] = React.useState(0);
  const [multiplier, setMultiplier] = React.useState(2);
  const [isPaused, setIsPaused] = React.useState(false);
  const [currentLoop, setCurrentLoop] = React.useState(0);

  const containerRef = React.useRef<HTMLDivElement>(null);
  const marqueeRef = React.useRef<HTMLDivElement>(null);

  // Calculate how many copies we need to fill the screen + buffer
  React.useEffect(() => {
    if (!containerRef.current || !marqueeRef.current) return;

    const calculateMultiplier = () => {
      if (containerRef.current && marqueeRef.current) {
        const containerW = containerRef.current.getBoundingClientRect().width;
        const marqueeW = marqueeRef.current.getBoundingClientRect().width;

        setContainerWidth(containerW);
        setMarqueeWidth(marqueeW);

        if (marqueeW > 0 && containerW > 0) {
          // Calculate how many copies needed to fill container width + extra buffer
          const copiesNeeded = Math.ceil(containerW / marqueeW) + 2;
          setMultiplier(Math.max(2, copiesNeeded));
        }
      }
    };

    // Initial calculation with a small delay to ensure DOM is ready
    const timer = setTimeout(calculateMultiplier, 0);

    const resizeObserver = new ResizeObserver(() => {
      calculateMultiplier();
    });

    resizeObserver.observe(containerRef.current);
    if (marqueeRef.current) {
      resizeObserver.observe(marqueeRef.current);
    }

    return () => {
      clearTimeout(timer);
      resizeObserver.disconnect();
    };
  }, [items]);

  // Calculate duration based on speed and width
  const duration = React.useMemo(() => {
    if (speed <= 0 || marqueeWidth === 0) return 0;
    return marqueeWidth / speed;
  }, [speed, marqueeWidth]);

  // Handle animation end for loop counting
  const handleAnimationIteration = React.useCallback(() => {
    if (loop === 0) {
      onCycleComplete?.();
      return;
    }

    const nextLoop = currentLoop + 1;
    setCurrentLoop(nextLoop);

    if (nextLoop < loop) {
      onCycleComplete?.();
    } else {
      onFinish?.();
    }
  }, [currentLoop, loop, onCycleComplete, onFinish]);

  if (!items?.length) return null;

  const gapValue = typeof gap === "number" ? `${gap}px` : gap;
  const gradientWidthValue =
    typeof gradientWidth === "number" ? `${gradientWidth}px` : gradientWidth;
  const animationName = direction === "right" ? "cm-scroll-right" : "cm-scroll";
  const shouldPause = !play || isPaused;
  const shouldStop = loop > 0 && currentLoop >= loop;

  return (
    <div
      ref={containerRef}
      className={className}
      role="region"
      aria-label={ariaLabel}
      onMouseEnter={() => pauseOnHover && setIsPaused(true)}
      onMouseLeave={() => pauseOnHover && setIsPaused(false)}
      onClick={() => pauseOnClick && setIsPaused(!isPaused)}
      style={
        {
          ["--cm-gap" as any]: gapValue,
          ["--cm-duration" as any]: `${duration}s`,
          ["--cm-delay" as any]: `${delay}s`,
          ["--cm-gradient-color" as any]: gradientColor,
          ["--cm-gradient-width" as any]: gradientWidthValue,
          position: "relative",
        } as React.CSSProperties
      }
    >
      {gradient && (
        <>
          <div className="cm-gradient cm-gradient-left" />
          <div className="cm-gradient cm-gradient-right" />
        </>
      )}

      <div className="cm-viewport">
        <div
          className={`cm-track ${trackClassName ?? ""}`}
          style={{
            animationPlayState:
              shouldPause || shouldStop ? "paused" : "running",
          }}
          onAnimationIteration={handleAnimationIteration}
        >
          {Array.from({ length: multiplier }).map((_, groupIdx) => (
            <React.Fragment key={groupIdx}>
              <div
                ref={groupIdx === 0 ? marqueeRef : null}
                className="cm-group"
                aria-hidden={groupIdx !== 0}
              >
                {items.map((item, idx) => (
                  <span
                    key={`${groupIdx}-${idx}`}
                    className={`cm-item ${itemClassName ?? ""}`}
                  >
                    {item}
                  </span>
                ))}
              </div>
              {/* Add gap between groups except for the last one */}
              {groupIdx < multiplier - 1 && <div className="cm-group-gap" />}
            </React.Fragment>
          ))}
        </div>
      </div>

      <style jsx>{`
        .cm-viewport {
          overflow: hidden;
          width: 100%;
        }
        .cm-track {
          display: flex;
          width: max-content;
          animation: ${animationName} var(--cm-duration) linear infinite;
          animation-delay: var(--cm-delay);
          will-change: transform;
        }
        .cm-group {
          display: flex;
          align-items: center;
          gap: var(--cm-gap);
          white-space: nowrap;
          flex-shrink: 0;
        }
        .cm-group-gap {
          width: var(--cm-gap);
          flex-shrink: 0;
        }
        .cm-item {
          display: inline-flex;
          align-items: center;
          white-space: nowrap;
          flex-shrink: 0;
        }
        .cm-gradient {
          position: absolute;
          top: 0;
          bottom: 0;
          width: var(--cm-gradient-width);
          z-index: 10;
          pointer-events: none;
        }
        .cm-gradient-left {
          left: 0;
          background: linear-gradient(
            to right,
            var(--cm-gradient-color),
            transparent
          );
        }
        .cm-gradient-right {
          right: 0;
          background: linear-gradient(
            to left,
            var(--cm-gradient-color),
            transparent
          );
        }
        @keyframes cm-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-100% / ${multiplier}));
          }
        }
        @keyframes cm-scroll-right {
          0% {
            transform: translateX(calc(-100% / ${multiplier}));
          }
          100% {
            transform: translateX(0);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .cm-track {
            animation: none;
            transform: none;
          }
        }
      `}</style>
    </div>
  );
}
