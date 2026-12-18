import React, { useEffect, useState } from 'react';
import { Volume2, Square } from 'lucide-react';
import { UI_STRINGS } from '../data/registries';
import { voiceAudioManager } from '../engine/audioManager';
import { localize } from '../engine/storyEngine';
import { DialogueLine, GameState, Language } from '../types/game';

interface DialogueBlockProps {
  line: DialogueLine;
  language: Language;
  state: GameState;
  audioEnabled: boolean;
}

export const DialogueBlock: React.FC<DialogueBlockProps> = ({
  line,
  language,
  state,
  audioEnabled,
}) => {
  const [hasRecording, setHasRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const src = voiceAudioManager.resolveAudioSrc(line, language);
    if (!src) {
      setHasRecording(false);
      return;
    }

    voiceAudioManager.checkAvailability(src).then((available) => {
      if (!cancelled) {
        setHasRecording(available);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [line, language]);

  useEffect(() => {
    const sync = () => {
      setIsPlaying(voiceAudioManager.getCurrentPlayingId() === line.id);
    };
    sync();
    return voiceAudioManager.subscribe(sync);
  }, [line.id]);

  const handleTogglePlay = async () => {
    if (isPlaying) {
      voiceAudioManager.stop();
    } else {
      await voiceAudioManager.play(line, language);
    }
  };

  return (
    <blockquote className="my-5 py-3.5 px-4 bg-[#A69A7C]/20 border-y border-[#3D484C]/35">
      <div className="flex items-center justify-between gap-4 mb-1.5">
        <cite className="not-italic font-archival text-xs uppercase tracking-wider text-[#873F3B]">
          {localize(line.speaker, language, state)}
        </cite>

        {audioEnabled && hasRecording && (
          <button
            type="button"
            onClick={handleTogglePlay}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-archival border border-[#3D484C]/55 bg-[#D5D0C2] text-[#34332E] hover:bg-[#A69A7C]/35 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {isPlaying ? (
              <>
                <Square className="w-3 h-3" />
                <span>{localize(UI_STRINGS.audio.stop, language)}</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5" />
                <span>{localize(UI_STRINGS.audio.play, language)}</span>
              </>
            )}
          </button>
        )}
      </div>

      <p className="font-typewriter text-[16px] leading-relaxed text-[#34332E] italic">
        {localize(line.text, language, state)}
      </p>
    </blockquote>
  );
};
