import { useState, useEffect } from "react";

export function TypeWriter({ words, className = "", speed = 80, pause = 2000 }: { words: string[]; className?: string; speed?: number; pause?: number }) {
  const [text, setText] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx % words.length] ?? "";
    const timer = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, text.length + 1));
        if (text.length + 1 === current.length) setTimeout(() => setDeleting(true), pause);
      } else {
        setText(current.slice(0, text.length - 1));
        if (text.length === 0) { setDeleting(false); setWordIdx((i) => i + 1); }
      }
    }, deleting ? speed / 2 : speed);
    return () => clearTimeout(timer);
  }, [text, deleting, wordIdx, words, speed, pause]);

  return <span className={className}>{text}<span className="animate-pulse">|</span></span>;
}
