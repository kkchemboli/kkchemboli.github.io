import { useEffect, useState } from "react";

const FULL_TEXT = "I'm Krishna Koundinya\nChemboli";
const TYPING_SPEED = 80;

export function TypewriterName() {
  const [displayed, setDisplayed] = useState("");
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    if (displayed.length >= FULL_TEXT.length) {
      setShowCursor(false);
      return;
    }
    const timeout = setTimeout(() => {
      setDisplayed(FULL_TEXT.slice(0, displayed.length + 1));
    }, TYPING_SPEED);
    return () => clearTimeout(timeout);
  }, [displayed]);

  const lines = displayed.split("\n");

  return (
    <a
      className="typewriter-text"
      href="#top"
      style={{ whiteSpace: "pre-wrap", textDecoration: "none" }}
    >
      {lines.map((line, i) => (
        <span key={i}>
          {line}
          {i < lines.length - 1 && <br />}
        </span>
      ))}
      {showCursor && (
        <span
          style={{
            display: "inline-block",
            width: "0.08em",
            height: "0.85em",
            background: "currentColor",
            verticalAlign: "baseline",
            marginLeft: "2px",
            animation: displayed.length < FULL_TEXT.length
              ? "none"
              : "blink-caret 0.75s step-end 5",
          }}
        />
      )}
    </a>
  );
}
