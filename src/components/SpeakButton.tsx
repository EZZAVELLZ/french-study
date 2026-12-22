"use client";

export function SpeakButton({ text, label = "Play" }: { text: string; label?: string }) {
  function speak() {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "fr-FR";
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  }
  return (
    <button type="button" className="btn ghost" onClick={speak}>
      {label}
    </button>
  );
}
