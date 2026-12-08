import type { KaradenizCity } from '../data/karadenizCities';

interface EditorialPlateProps {
  city: KaradenizCity;
}

export function EditorialPlate({ city }: EditorialPlateProps) {
  return (
    <div className="relative h-full min-h-[280px] lg:min-h-[340px] w-full overflow-hidden rounded-xl border border-hairline bg-[#EBE7DD] p-6 flex flex-col justify-between select-none">
      {/* Subtle topographic SVG engraving background */}
      <svg
        viewBox="0 0 480 320"
        fill="none"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-55"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id={`grid-${city.id}`} width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" stroke="#143D2B" strokeWidth="0.4" strokeOpacity="0.14" />
          </pattern>
        </defs>
        <rect width="480" height="320" fill={`url(#grid-${city.id})`} />

        {/* Contour rings */}
        <path
          d="M-20 260 C 80 210, 160 250, 260 190 C 340 142, 410 175, 500 120"
          stroke="#143D2B"
          strokeWidth="1.2"
          strokeOpacity="0.3"
        />
        <path
          d="M-20 285 C 95 235, 175 275, 285 215 C 365 170, 425 200, 505 155"
          stroke="#143D2B"
          strokeWidth="0.9"
          strokeOpacity="0.22"
        />
        <path
          d="M-10 230 C 70 175, 165 215, 250 155 C 325 102, 400 135, 495 85"
          stroke="#8C4A1F"
          strokeWidth="0.9"
          strokeOpacity="0.24"
          strokeDasharray="4 4"
        />

        {/* Motif silhouette */}
        {city.motif === 'mountain' && (
          <path
            d="M40 280 L145 140 L215 210 L300 110 L420 280"
            stroke="#143D2B"
            strokeWidth="1.6"
            strokeOpacity="0.45"
            fill="#143D2B"
            fillOpacity="0.06"
          />
        )}
        {city.motif === 'tea' && (
          <g stroke="#143D2B" strokeWidth="1.4" strokeOpacity="0.4">
            <path d="M20 220 Q 160 180 460 215" />
            <path d="M20 245 Q 190 205 460 240" />
            <path d="M20 270 Q 220 235 460 265" />
          </g>
        )}
        {city.motif === 'canyon' && (
          <g stroke="#143D2B" strokeWidth="1.4" strokeOpacity="0.42">
            <path d="M40 75 L155 150 L170 280" />
            <path d="M440 75 L315 150 L295 280" />
            <path d="M195 280 C 210 220, 255 215, 265 280" stroke="#8C4A1F" />
          </g>
        )}
        {city.motif === 'river' && (
          <path
            d="M70 300 C 120 240, 260 250, 220 185 C 185 128, 330 130, 390 65"
            stroke="#143D2B"
            strokeWidth="2.2"
            strokeOpacity="0.38"
          />
        )}
        {city.motif === 'coast' && (
          <g stroke="#143D2B" strokeWidth="1.3" strokeOpacity="0.4">
            <path d="M0 220 C 90 205, 160 240, 250 220 C 330 202, 410 235, 480 215" />
            <path d="M0 245 C 95 230, 175 262, 260 244 C 340 228, 415 256, 480 238" />
          </g>
        )}

        {/* Archival compass rose */}
        <g transform="translate(415, 58)" stroke="#143D2B" strokeOpacity="0.45">
          <circle cx="0" cy="0" r="22" strokeWidth="0.9" />
          <circle cx="0" cy="0" r="16" strokeWidth="0.5" strokeDasharray="2 2" />
          <path d="M0 -26 L0 26 M-26 0 L26 0" strokeWidth="0.8" />
          <path d="M0 -18 L4 -4 L0 0 L-4 -4 Z" fill="#143D2B" fillOpacity="0.55" />
        </g>
      </svg>

      {/* Top plate metadata */}
      <div className="relative z-10 flex items-center justify-between text-xs font-mono tracking-wider text-ink-muted tabular-nums">
        <span>LEVHA {city.plateCode} / {city.subRegion.toUpperCase()}</span>
        <span>{city.coordinates}</span>
      </div>

      {/* Bottom editorial caption */}
      <div className="relative z-10 mt-auto pt-12">
        <div className="border-t border-hairline pt-4">
          <p className="font-mono text-[11px] tracking-widest uppercase text-forest mb-1">
            Coğrafi Profil · {city.elevationProfile}
          </p>
          <p className="font-serif text-xl font-medium text-ink leading-snug">
            {city.topLandmark}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Öne çıkan tat: {city.signatureDish}
          </p>
        </div>
      </div>
    </div>
  );
}
