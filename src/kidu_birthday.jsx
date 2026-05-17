import { useState } from "react";
import RevealMessage from "./components/RevealMessage";
import MainCelebration from "./components/MainCelebration";

export default function KiduBirthday() {
  const [revealed, setRevealed] = useState(false);

  if (!revealed) {
    return <RevealMessage onReveal={() => setRevealed(true)} />;
  }

  return <MainCelebration />;
}
