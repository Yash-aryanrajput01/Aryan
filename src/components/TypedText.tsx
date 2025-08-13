// TypedText.tsx - Reusable, lightweight typewriter effect
// HOW TO EDIT:
// - Change the words array where this component is used (e.g., in Hero.tsx)
// - Optional: tweak typingSpeed, deletingSpeed, and pauseTime props
// - Styling: pass Tailwind classes via `className`

import { useEffect, useState } from "react";

export interface TypedTextProps {
  words: string[]; // e.g., ["Study Korea", "Job Korea"]
  typingSpeed?: number; // ms per character when typing
  deletingSpeed?: number; // ms per character when deleting
  pauseTime?: number; // pause after a word completes (ms)
  className?: string; // Tailwind classes for text styling
}

const TypedText = ({
  words,
  typingSpeed = 120,
  deletingSpeed = 60,
  pauseTime = 1200,
  className = "",
}: TypedTextProps) => {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const currentWord = words[index % words.length] ?? "";
    let timer: number;

    if (!isDeleting) {
      if (text.length < currentWord.length) {
        timer = window.setTimeout(
          () => setText(currentWord.slice(0, text.length + 1)),
          typingSpeed
        );
      } else {
        timer = window.setTimeout(() => setIsDeleting(true), pauseTime);
      }
    } else {
      if (text.length > 0) {
        timer = window.setTimeout(
          () => setText(currentWord.slice(0, text.length - 1)),
          deletingSpeed
        );
      } else {
        setIsDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      }
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, index, words, typingSpeed, deletingSpeed, pauseTime]);

  return (
    <span className={className} aria-live="polite" aria-label={text}>
      {text}
    </span>
  );
};

export default TypedText;
