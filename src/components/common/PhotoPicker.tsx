'use client';

import React, { useRef } from 'react';
import { ImagePlus, X } from 'lucide-react';
import { SAMPLE_PHOTOS } from '@/data/demoData';

function shrink(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new window.Image();
      img.onload = () => {
        const max = 640;
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = img.width * scale;
        c.height = img.height * scale;
        c.getContext('2d')?.drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL('image/jpeg', 0.6));
      };
      img.onerror = reject;
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export default function PhotoPicker({
  photos,
  onChange,
  max = 4,
}: {
  photos: string[];
  onChange: (p: string[]) => void;
  max?: number;
  dark?: boolean;
}) {
  const ref = useRef<HTMLInputElement>(null);

  const add = async (files: FileList | null) => {
    if (!files) return;
    const out: string[] = [];
    for (const f of Array.from(files).slice(0, max - photos.length)) {
      try {
        out.push(await shrink(f));
      } catch {
        // skip unreadable file
      }
    }
    onChange([...photos, ...out]);
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {photos.map((p, i) => (
          <div key={i} className="relative w-20 h-20 rounded-[10px] overflow-hidden border border-[#E5DFD2]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p} alt={`Upload ${i + 1}`} className="w-full h-full object-cover" />
            <button
              type="button"
              onClick={() => onChange(photos.filter((_, j) => j !== i))}
              className="absolute top-1 right-1 bg-[#192F28]/80 text-[#F5F1E8] rounded-full p-0.5"
              aria-label="Remove photo"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ))}
        {photos.length < max && (
          <button
            type="button"
            onClick={() => ref.current?.click()}
            className="w-20 h-20 rounded-[10px] border border-dashed border-[#C8C0AF] bg-[#FAF7F0] text-[#77766E] hover:text-[#292C29] hover:border-[#253D35] flex flex-col items-center justify-center gap-1 text-[11px] font-medium"
          >
            <ImagePlus className="w-5 h-5" />
            <span>Upload</span>
          </button>
        )}
      </div>
      <input
        ref={ref}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(e) => {
          add(e.target.files);
          e.target.value = '';
        }}
      />
      {photos.length < max && (
        <button
          type="button"
          onClick={() => onChange([...photos, SAMPLE_PHOTOS[photos.length % SAMPLE_PHOTOS.length]])}
          className="text-xs font-medium text-[#526B5C] hover:text-[#253D35] underline underline-offset-2"
        >
          Use a sample property photo
        </button>
      )}
    </div>
  );
}
