"use client";

import { copy } from "@/content/i18n";
import { useSound } from "@/components/providers/SoundProvider";

export function SoundToggle() {
  const { enabled, toggle } = useSound();
  const label = enabled ? copy.nav.soundOff : copy.nav.soundOn;

  return (
    <button
      type="button"
      className={`sound-toggle${enabled ? " is-on" : ""}`}
      aria-label={label}
      aria-pressed={enabled}
      onClick={toggle}
      data-sound-toggle
    >
      <span className="sound-toggle-icon" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="sound-toggle-label">
        {enabled ? copy.nav.soundPlaying : copy.nav.soundMuted}
      </span>
    </button>
  );
}
