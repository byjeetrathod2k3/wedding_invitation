import React from 'react';
import { ChevronDown, ChevronUp, MapPin, Phone } from 'lucide-react';
import { weddingConfig, type Language } from '../../config/weddingConfig';
import { HeritagePlaqueFrame } from './HeritagePlaqueFrame';

interface ExtendedFamilyDrawerProps {
  lang: Language;
  isOpen: boolean;
  onToggle: () => void;
  enableOrbit?: boolean;
}

export const ExtendedFamilyDrawer: React.FC<ExtendedFamilyDrawerProps> = ({
  lang,
  isOpen,
  onToggle,
  enableOrbit = true,
}) => {
  const { families } = weddingConfig;

  return (
    <div className="mt-4 sm:mt-5 relative z-10">
      {/* Minimal Heritage Pill Toggle */}
      <div className="flex justify-center">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls="extended-family-drawer"
          className="inline-flex items-center gap-2.5 min-h-[44px] px-6 py-2.5 rounded-full border border-[#B89452]/70 bg-[#FBF6EB]/90 text-[#781E25] hover:bg-[#781E25] hover:text-[#FBF6EB] hover:border-[#781E25] transition-all duration-300 font-gu-sans text-sm font-semibold shadow-[0_6px_18px_rgba(56,39,31,0.08)] cursor-pointer"
        >
          <span>
            {lang === 'gu'
              ? isOpen
                ? 'નિમંત્રક તથા મોસાળ પક્ષ બંધ કરો'
                : 'નિમંત્રક, મોસાળ તથા સ્નેહી પરિવારજનો'
              : isOpen
              ? 'Hide Extended Family'
              : 'Nimantrak, Mosal & Extended Family'}
          </span>
          {isOpen ? (
            <ChevronUp className="w-4 h-4 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 shrink-0" />
          )}
        </button>
      </div>

      {isOpen && (
        <div
          id="extended-family-drawer"
          className="mt-5 sm:mt-6 p-5 sm:p-7 lg:p-8 relative text-[#38271F]"
        >
          <HeritagePlaqueFrame orbitDelaySec={-0.9} enableOrbit={enableOrbit} />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-8">
            {/* Nimantrak */}
            <div className="space-y-2.5 text-center md:text-left">
              <h4 className="font-gu-display text-lg sm:text-xl font-bold text-[#781E25]">
                {families.nimantrak.heading[lang]}
              </h4>
              <p className="font-gu-serif text-[15px] sm:text-base text-[#38271F] leading-relaxed flex items-start justify-center md:justify-start gap-2">
                <MapPin className="w-4 h-4 text-[#B89452] shrink-0 mt-1" />
                <span>{families.nimantrak.address[lang]}</span>
              </p>
              <div className="pt-1 flex flex-wrap justify-center md:justify-start gap-2.5">
                {families.nimantrak.contacts.map((contact) => (
                  <a
                    key={contact.phoneTel}
                    href={`tel:${contact.phoneTel}`}
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-[#FBF6EB] border border-[#B89452]/55 text-xs sm:text-sm font-gu-sans text-[#38271F] hover:border-[#781E25] hover:text-[#781E25] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#781E25]" />
                    <span>{contact.name[lang]}</span>
                    <span className="font-semibold text-[#781E25]">{contact.phoneDisplay}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Mosal & Bhanej */}
            <div className="space-y-5 text-center md:text-left">
              <div>
                <h4 className="font-gu-display text-lg sm:text-xl font-bold text-[#781E25]">
                  {families.mosal.heading[lang]}
                </h4>
                <ul className="mt-1.5 space-y-1 font-gu-serif text-[15px] sm:text-base text-[#38271F]">
                  {families.mosal.names.map((item, idx) => (
                    <li key={idx}>{item[lang]}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-gu-display text-lg sm:text-xl font-bold text-[#781E25]">
                  {families.bhanej.heading[lang]}
                </h4>
                <ul className="mt-1.5 space-y-1 font-gu-serif text-[15px] sm:text-base text-[#38271F]">
                  {families.bhanej.names.map((item, idx) => (
                    <li key={idx}>{item[lang]}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Tahuko & Lineage Root */}
            <div className="md:col-span-2 pt-5 border-t border-[#B89452]/35 text-center space-y-2">
              <h4 className="font-gu-display text-lg sm:text-xl font-bold text-[#781E25]">
                {families.tahuko.heading[lang]}
              </h4>
              <p className="font-gu-serif text-[15px] sm:text-base text-[#38271F] whitespace-pre-line leading-relaxed">
                {families.tahuko.verse[lang]}
              </p>
              <p className="font-gu-sans text-sm sm:text-base font-semibold text-[#781E25]">
                {families.tahuko.children[lang]}
              </p>
              <p className="pt-2 text-xs sm:text-sm font-gu-sans text-[#38271F]/80">
                {families.lineageRoot[lang]}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
