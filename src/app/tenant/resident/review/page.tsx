'use client';

import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import ResidentNav from '@/components/ops/ResidentNav';
import NotResident from '@/components/ops/NotResident';
import PhotoPicker from '@/components/common/PhotoPicker';

function Stars({
  value,
  onChange,
  label,
}: {
  value: number;
  onChange: (n: number) => void;
  label: string;
}) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-[#292C29]">{label}</span>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            type="button"
            key={n}
            onClick={() => onChange(n)}
            aria-label={`${n} stars for ${label}`}
          >
            <Star
              className={`w-5 h-5 ${
                n <= value ? 'fill-[#C98260] text-[#C98260]' : 'text-[#D4CCB9]'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function ResidentReview() {
  const { residents, properties, reviews, currentAccount, addReview } = useApp();
  const me = residents.find((r) => r.tenantId === currentAccount?.id);
  const prop = properties.find((p) => p.id === me?.propertyId);
  const existing = reviews.find(
    (r) => r.tenantId === me?.tenantId && r.propertyId === me?.propertyId
  );
  const [overall, setOverall] = useState(existing?.rating || 4);
  const [clean, setClean] = useState(existing?.cleanliness || 4);
  const [food, setFood] = useState(existing?.food || 4);
  const [safety, setSafety] = useState(existing?.safety || 4);
  const [text, setText] = useState(existing?.text || '');
  const [photos, setPhotos] = useState<string[]>(existing?.photos || []);

  if (!me || !prop) {
    return (
      <div>
        <ResidentNav />
        <NotResident />
      </div>
    );
  }
  const all = reviews.filter((r) => r.propertyId === prop.id);

  return (
    <div className="space-y-6 pb-16">
      <ResidentNav />

      <div className="border-b border-[#E5DFD2] pb-4">
        <h1 className="font-serif text-3xl text-[#292C29]">Review {prop.name}</h1>
        <p className="text-sm text-[#77766E] mt-1">
          Only verified residents who live here can publish a review.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          addReview({
            propertyId: prop.id,
            tenantId: me.tenantId!,
            tenantName: 'Verified resident',
            rating: overall,
            cleanliness: clean,
            food,
            safety,
            text: text.trim(),
            photos,
          });
        }}
        className="bg-[#FAF7F0] border border-[#E5DFD2] rounded-[12px] p-5 sm:p-6 space-y-4 max-w-2xl"
      >
        <Stars label="Overall stay" value={overall} onChange={setOverall} />
        <Stars label="Cleanliness & hygiene" value={clean} onChange={setClean} />
        <Stars label="Food quality" value={food} onChange={setFood} />
        <Stars label="Safety" value={safety} onChange={setSafety} />
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          placeholder="What should future students know about living here?"
          className="w-full border border-[#D4CCB9] bg-[#F5F1E8] rounded-[10px] px-3.5 py-2.5 text-sm"
          required
        />
        <div>
          <p className="text-xs font-medium text-[#77766E] mb-2">
            Add photos of your room, meals, or common areas
          </p>
          <PhotoPicker photos={photos} onChange={setPhotos} />
        </div>
        <button
          type="submit"
          className="px-5 py-2.5 rounded-[10px] bg-[#253D35] hover:bg-[#192F28] text-[#F5F1E8] text-xs font-medium"
        >
          {existing ? 'Update review' : 'Publish review'}
        </button>
      </form>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl text-[#292C29]">Resident reviews ({all.length})</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {all.map((r) => (
            <div key={r.id} className="bg-[#FAF7F0] border border-[#E5DFD2] rounded-[12px] p-5 space-y-2.5 text-sm">
              <div className="flex items-center justify-between">
                <strong className="text-[#292C29]">{r.tenantId === me.tenantId ? 'You' : r.tenantName}</strong>
                <span className="inline-flex items-center gap-1 text-[#253D35] font-semibold">
                  <Star className="w-4 h-4 fill-[#C98260] text-[#C98260]" />
                  {r.rating}
                </span>
              </div>
              <p className="text-xs text-[#77766E] leading-relaxed">{r.text}</p>
              {r.photos.length > 0 && (
                <div className="flex gap-2">
                  {r.photos.map((p, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={i} src={p} alt="Resident photo" className="w-16 h-16 rounded-[8px] object-cover border border-[#E5DFD2]" />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
