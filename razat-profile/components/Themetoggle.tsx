"use client";

const DURATION = 550; //CIRCLE DURATION IN MS

export default function ThemeToggle() {
  // Runs when the button is clicked
  function toggleTheme(event: React.MouseEvent<HTMLButtonElement>) {
    const html = document.documentElement;

    //Centre where ripple starts
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    //Diameter to cover everything
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    //Switch to toggle
    function switchTheme() {
      const isDark = html.classList.toggle("dark");
      localStorage.setItem("theme", isDark ? "dark" : "light");
    }

    //Turn off animation
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!document.startViewTransition || reduceMotion) {
      switchTheme();
      return;
    }

    //Run switch theme
    const transition = document.startViewTransition(switchTheme);

    //Start animation
    transition.ready.then(() => {
      html.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: DURATION,
          easing: "ease-in-out",
          pseudoElement: "::view-transition-new(root)",
        },
      );

      const ring = document.createElement("div");
      ring.className = "theme-ripple";
      document.body.appendChild(ring);

      ring
        .animate(
          [
            // start: a dot at the button
            {
              left: `${x}px`,
              top: `${y}px`,
              width: "0px",
              height: "0px",
              opacity: 1,
            },
            {
              left: `${x - radius}px`,
              top: `${y - radius}px`,
              width: `${radius * 2}px`,
              height: `${radius * 2}px`,
              opacity: 0.2,
            },
          ],
          { duration: DURATION, easing: "ease-in-out" },
        )
        .finished.then(() => ring.remove());
    });
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Switch between light and dark mode"
      className="theme-toggle cursor-pointer transition-colors"
    >
      {/* Moon icon: shown in light mode (click to go dark) */}
      <svg
        className="icon-moon h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>

      {/* Sun icon: shown in dark mode (click to go light) */}
      <svg
        className="icon-sun h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="5" />
        <line x1="12" y1="1" x2="12" y2="3" />
        <line x1="12" y1="21" x2="12" y2="23" />
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
        <line x1="1" y1="12" x2="3" y2="12" />
        <line x1="21" y1="12" x2="23" y2="12" />
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
      </svg>
    </button>
  );
}
