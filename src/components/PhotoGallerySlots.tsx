import React, { useState } from 'react';
import { ImagePlus, RotateCcw } from 'lucide-react';
import { PhotoSlot } from '../data/portfolioData';

interface PhotoGallerySlotsProps {
  slots: PhotoSlot[];
}

export const PhotoGallerySlots: React.FC<PhotoGallerySlotsProps> = ({ slots }) => {
  const [previews, setPreviews] = useState<Record<string, string>>({});
  const [broken, setBroken] = useState<Record<string, boolean>>({});

  const handleFileChange = (slotId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreviews((prev) => ({ ...prev, [slotId]: url }));
    setBroken((prev) => ({ ...prev, [slotId]: false }));
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-4">
        <h4 className="text-xs font-mono text-[var(--text-muted)]">
          Gallery &amp; Snapshots
        </h4>
      </div>

      <div className={`grid grid-cols-1 gap-3.5 ${slots.length > 1 ? 'sm:grid-cols-2' : ''}`}>
        {slots.map((slot) => {
          const activeSrc = previews[slot.id] ?? slot.src;
          const hasImage = Boolean(activeSrc) && !broken[slot.id];
          const isContain = slot.fit === 'contain';

          return (
            <div
              key={slot.id}
              className="group relative rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] overflow-hidden"
            >
              {hasImage ? (
                isContain ? (
                  <div className="flex flex-col">
                    <div className="bg-[var(--bg-canvas)] flex items-center justify-center p-2">
                      <img
                        src={activeSrc}
                        alt={slot.caption}
                        referrerPolicy="no-referrer"
                        onError={() => setBroken((prev) => ({ ...prev, [slot.id]: true }))}
                        className="w-full h-auto max-h-[380px] object-contain rounded-lg"
                      />
                    </div>
                    <div className="px-3.5 py-2.5 border-t border-[var(--border-hairline)] flex items-center justify-between gap-2 bg-[var(--bg-subtle)]">
                      <span className="text-xs font-medium text-[var(--text-primary)] truncate">
                        {slot.caption}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="relative aspect-[4/3] w-full">
                    <img
                      src={activeSrc}
                      alt={slot.caption}
                      referrerPolicy="no-referrer"
                      onError={() => setBroken((prev) => ({ ...prev, [slot.id]: true }))}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent p-3 flex items-end justify-between gap-2">
                      <span className="text-xs font-medium text-[#F4F7FB] truncate">
                        {slot.caption}
                      </span>
                      {previews[slot.id] && (
                        <button
                          type="button"
                          onClick={() =>
                            setPreviews((prev) => {
                              const next = { ...prev };
                              delete next[slot.id];
                              return next;
                            })
                          }
                          aria-label={`Reset preview for ${slot.caption}`}
                          className="inline-flex items-center gap-1 rounded px-2 py-1 bg-[#1B2940]/90 border border-[#2E4263] font-mono text-[11px] text-[#C4D0E0] hover:text-[#F4F7FB] shrink-0"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Reset</span>
                        </button>
                      )}
                    </div>
                  </div>
                )
              ) : (
                <label className="flex flex-col items-center justify-center aspect-[4/3] p-5 text-center cursor-pointer hover:bg-[var(--bg-surface)] transition-colors">
                  <div className="w-10 h-10 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] flex items-center justify-center text-[var(--accent-cyan)] mb-3 group-hover:border-[var(--accent-cyan)]/60 transition-colors">
                    <ImagePlus className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <span className="text-sm font-medium text-[var(--text-primary)]">
                    {slot.caption}
                  </span>
                  <span className="mt-1 text-xs text-[var(--text-muted)] max-w-[24ch] leading-relaxed">
                    {slot.hint}
                  </span>
                  <span className="mt-3 font-mono text-[11px] text-[var(--accent-cyan)] underline underline-offset-4">
                    Add photo preview
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange(slot.id, e)}
                    className="sr-only"
                  />
                </label>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
