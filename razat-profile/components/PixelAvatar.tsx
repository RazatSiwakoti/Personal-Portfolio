"use client";

// PixelAvatar.tsx: profile photo that swaps to a second photo through a random pixel transition
// Hover (desktop) or tap (touch): white pixels pop in at random, the photo swaps, pixels pop out at random
import Image from "next/image";
import { gsap } from "gsap";
import { useEffect, useRef, useState } from "react";

const GRID = 12; // 12 x 12 pixels
const STEP = 0.4; // seconds for the pixels to cover (and again to uncover)

type PhotoFit = { zoom?: number; focus?: string };

type PixelAvatarProps = {
  photo1: string;
  photo2: string;
  alt: string;
  fit1?: PhotoFit;
  fit2?: PhotoFit;
};

function fitStyle({ zoom = 1, focus = "50% 50%" }: PhotoFit = {}) {
  return {
    objectPosition: focus,
    transform: `scale(${zoom})`,
    transformOrigin: focus,
  };
}

export default function PixelAvatar({
  photo1,
  photo2,
  alt,
  fit1,
  fit2,
}: PixelAvatarProps) {
  const pixelsRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLDivElement>(null);
  const swapCall = useRef<gsap.core.Tween | null>(null);
  const interacted = useRef(false);
  const [active, setActive] = useState(false);
  const [hint, setHint] = useState(false);

  // "Hover to reveal" hint that blinks until the visitor interacts
  useEffect(() => {
    let t1 = 0;
    let t2 = 0;
    const loop = (wait: number) => {
      t1 = window.setTimeout(() => {
        if (interacted.current) return;
        setHint(true);
        t2 = window.setTimeout(() => {
          setHint(false);
          if (!interacted.current) loop(1500);
        }, 1500);
      }, wait);
    };
    loop(3000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  function stopHint() {
    interacted.current = true;
    setHint(false);
  }

  function animate(show: boolean) {
    setActive(show);
    const grid = pixelsRef.current;
    const photo = activeRef.current;
    if (!grid || !photo) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      photo.style.display = show ? "block" : "none";
      return;
    }

    const pixels = grid.querySelectorAll(".pixel");
    gsap.killTweensOf(pixels);
    swapCall.current?.kill();
    gsap.set(pixels, { display: "none" });

    const each = STEP / pixels.length;
    gsap.to(pixels, {
      display: "block",
      duration: 0,
      stagger: { each, from: "random" },
    });
    swapCall.current = gsap.delayedCall(STEP, () => {
      photo.style.display = show ? "block" : "none";
    });
    gsap.to(pixels, {
      display: "none",
      duration: 0,
      delay: STEP,
      stagger: { each, from: "random" },
    });
  }

  const isTouch = () =>
    "ontouchstart" in window ||
    navigator.maxTouchPoints > 0 ||
    window.matchMedia("(pointer: coarse)").matches;

  return (
    <div
      className="avatar relative h-56 w-56 shrink-0 cursor-pointer overflow-hidden rounded-full bg-white sm:h-72 sm:w-72 lg:h-[22rem] lg:w-[22rem]"
      role="button"
      tabIndex={0}
      aria-pressed={active}
      aria-label="Hover or tap to reveal profile photo"
      onMouseEnter={() => !isTouch() && !active && animate(true)}
      onMouseLeave={() => {
        if (isTouch() || !active) return;
        stopHint();
        animate(false);
      }}
      onMouseMove={() => !isTouch() && stopHint()}
      onClick={() => {
        if (!isTouch()) return;
        stopHint();
        animate(!active);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          stopHint();
          animate(!active);
        }
      }}
    >
      {/* Default photo (white background) */}
      <div className="absolute inset-0 bg-white">
        <Image
          src={photo1}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 352px, (min-width: 640px) 288px, 224px"
          priority
          className="object-cover"
          style={fitStyle(fit1)}
        />
      </div>

      {/* Revealed photo (white background, hidden until the pixels cover the avatar) */}
      <div
        ref={activeRef}
        className="absolute inset-0 z-[2] bg-white"
        style={{ display: "none" }}
      >
        <Image
          src={photo2}
          alt=""
          fill
          sizes="(min-width: 1024px) 352px, (min-width: 640px) 288px, 224px"
          priority
          className="object-cover"
          style={fitStyle(fit2)}
        />
      </div>

      {/* White pixel grid */}
      <div
        ref={pixelsRef}
        className="pointer-events-none absolute inset-0 z-[3]"
        aria-hidden="true"
      >
        {Array.from({ length: GRID * GRID }, (_, i) => (
          <div
            key={i}
            className="pixel absolute bg-white"
            style={{
              display: "none",
              left: `${(i % GRID) * (100 / GRID)}%`,
              top: `${Math.floor(i / GRID) * (100 / GRID)}%`,
              width: `${100 / GRID}%`,
              height: `${100 / GRID}%`,
            }}
          />
        ))}
      </div>

      {/* Hint overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[4] grid place-items-center bg-[#1118278c] text-[0.7rem] font-semibold text-white transition-opacity duration-300"
        style={{
          opacity: hint && !active ? 1 : 0,
          textShadow: "0 1px 3px #000000b3",
        }}
      >
        Hover to reveal
      </div>
    </div>
  );
}
