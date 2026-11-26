// TerminalPrompt.tsx: the "~/razat $ whoami" line that types itself out
// The typing is pure CSS (see "HERO SECTION" in globals.css), so no JavaScript is needed.

type TerminalPromptProps = {
  command: string; // the text that gets typed, e.g. "whoami"
};

export default function TerminalPrompt({ command }: TerminalPromptProps) {
  return (
    // font-mono = Geist Mono, so every letter is the same width (needed for typing)
    <p className="terminal-prompt font-mono text-sm sm:text-base lg:text-lg">
      {/* The folder and $ sign, slightly faded */}
      <span className="opacity-75">~/razat $ </span>

      {/* The typed command. --chars tells the CSS how many letters to type */}
      <span
        className="typing"
        style={{ "--chars": command.length } as React.CSSProperties}
      >
        {command}
      </span>

      {/* Blinking block cursor. aria-hidden: screen readers skip it */}
      <span className="terminal-cursor" aria-hidden="true" />
    </p>
  );
}
