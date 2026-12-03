"use client";

import { useEffect, useRef, type Ref } from "react";
import { Volume2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

let activeSpeech: SpeechSynthesisUtterance | null = null;

export function DeckPronunciation({
  text,
  compact = false,
  buttonRef,
}: {
  text: string;
  compact?: boolean;
  buttonRef?: Ref<HTMLButtonElement>;
}) {
  const ownedSpeech = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => () => {
    if (ownedSpeech.current && ownedSpeech.current === activeSpeech) {
      activeSpeech = null;
      window.speechSynthesis.cancel();
    }
  }, [text]);

  function play() {
    const synthesis = window.speechSynthesis;
    if (!synthesis || typeof SpeechSynthesisUtterance === "undefined") {
      toast.error("Pronunciation audio is unavailable in this browser.");
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "de-DE";
    utterance.rate = 0.8;
    const voices = synthesis.getVoices().filter((voice) => /^de(?:-|$)/i.test(voice.lang));
    utterance.voice = voices.find((voice) => voice.lang === "de-DE") ?? voices[0] ?? null;
    function complete() {
      if (activeSpeech === utterance) activeSpeech = null;
      if (ownedSpeech.current === utterance) ownedSpeech.current = null;
    }
    utterance.onend = complete;
    utterance.onerror = ({ error }) => {
      complete();
      if (error !== "canceled" && error !== "interrupted") {
        toast.error("German audio couldn’t play. Check whether your device has a German voice.");
      }
    };

    synthesis.cancel();
    activeSpeech = utterance;
    ownedSpeech.current = utterance;
    synthesis.speak(utterance);
  }

  return (
    <Button
      ref={buttonRef}
      aria-keyshortcuts={buttonRef ? "L" : undefined}
      type="button"
      variant={compact ? "ghost" : "outline"}
      size={compact ? "icon-sm" : "sm"}
      aria-label={compact ? `Listen to ${text}` : undefined}
      title={buttonRef ? "Listen (L)" : compact ? "Listen" : undefined}
      onClick={play}
    >
      <Volume2 aria-hidden data-icon={compact ? undefined : "inline-start"} />
      {!compact && "Listen"}
    </Button>
  );
}
