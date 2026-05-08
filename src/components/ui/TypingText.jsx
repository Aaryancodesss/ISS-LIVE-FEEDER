import { useEffect, useState } from "react";

function TypingText({ phrases }) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    const full = phrases[phraseIndex];
    let charIndex = 0;

    const type = setInterval(() => {
      charIndex += 1;
      setDisplayed(full.slice(0, charIndex));
      if (charIndex >= full.length) {
        clearInterval(type);
        setTimeout(() => {
          setPhraseIndex((current) => (current + 1) % phrases.length);
          setDisplayed("");
        }, 2000);
      }
    }, 45);

    return () => clearInterval(type);
  }, [phraseIndex, phrases]);

  return (
    <span className="font-display text-neon-cyan">
      {displayed}
      <span className="ml-1 inline-block animate-pulse">|</span>
    </span>
  );
}

export default TypingText;
