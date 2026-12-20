import React from 'react';
import { MapPin, Phone } from 'lucide-react';
import { weddingConfig, type Language } from '../../config/weddingConfig';
import { HeritagePlaqueFrame } from './HeritagePlaqueFrame';
import { LotusOrnamentSvg } from './LotusOrnamentSvg';
import { LotusHorizontalDivider, OrnamentalSideLabel } from './FamilyDetailsCard';

interface ExtendedFamilyDrawerProps {
  lang: Language;
  enableOrbit?: boolean;
}

/**
 * Permanently visible extended family showcase (Nimantrak, Mosal, Bhanej, Tahuko & Lineage)
 * crafted with identical HeritagePlaqueFrame geometry, scalloped crest labels, and
 * royal ivory-maroon-gold color continuity directly below the primary family panels.
 */
export const ExtendedFamilyDrawer: React.FC<ExtendedFamilyDrawerProps> = ({
  lang,
  enableOrbit = true,
}) => {
  const { families } = weddingConfig;

  return (
    <div
      id="extended-family-section"
      className="mt-7 sm:mt-9 max-w-[1060px] mx-auto relative z-10"
    >
      {/* Subtle Heritage Sub-Chapter Separator */}
      <div className="flex flex-col items-center text-center mb-4 sm:mb-5">
        <LotusOrnamentSvg
          variant="lotus"
          size="sm"
          showFlanks={true}
          className="w-44 sm:w-56 mb-1.5"
        />
        <p className="font-gu-sans text-xs sm:text-[13.5px] font-semibold text-[#781E25]">
          {lang === 'gu'
            ? '॥ નિમંત્રક, મોસાળ તથા સ્નેહી પરિવારજનો ॥'
            : 'Hosts, Maternal & Extended Families'}
        </p>
      </div>

      {/* Equal-Height Paired Heritage Plaques Matching Main Family Grid Alignment */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7 lg:gap-9 items-stretch">
        {/* Left Plaque: Nimantrak (Hosts & Contact Numbers + Residence) */}
        <article
          className="relative h-full flex flex-col pt-3 transition-transform duration-300 ease-out md:hover:-translate-y-[2px]"
          aria-label={families.nimantrak.heading[lang]}
        >
          <OrnamentalSideLabel text={lang === 'gu' ? 'નિમંત્રક' : 'Hosts'} />

          <div className="relative flex-1 flex flex-col justify-between text-center px-5 pt-7 pb-6 sm:px-7 sm:pt-8 sm:pb-7 lg:px-9 lg:pt-8 lg:pb-8">
            <HeritagePlaqueFrame orbitDelaySec={-0.7} enableOrbit={enableOrbit} />

            <div className="relative z-10">
              <h3 className="font-gu-display text-[clamp(1.45rem,2.15vw,1.9rem)] font-bold text-[#781E25] leading-snug">
                {lang === 'gu' ? 'સ્નેહભર્યું નિમંત્રણ' : 'Warm Invitations'}
              </h3>

              {/* Residence Address Subtitle */}
              <div className="mt-1.5 flex items-start justify-center gap-1.5 text-[#781E25]/92 px-2">
                <MapPin className="w-3.5 h-3.5 text-[#B89452] shrink-0 mt-1" aria-hidden="true" />
                <p className="font-gu-sans text-[clamp(0.84rem,1.08vw,0.96rem)] font-medium leading-relaxed">
                  {families.nimantrak.address[lang]}
                </p>
              </div>

              <LotusHorizontalDivider />
            </div>

            {/* Crisp Full-Width Host Contact Cards */}
            <ul className="relative z-10 flex-1 flex flex-col justify-center space-y-2.5 my-1">
              {families.nimantrak.contacts.map((contact) => (
                <li key={contact.phoneTel}>
                  <a
                    href={`tel:${contact.phoneTel}`}
                    className="group flex items-center justify-between gap-2.5 min-h-[46px] w-full rounded-xl border border-[#B89452]/50 bg-gradient-to-b from-[#FFFDF8] to-[#F9EFE0] px-3.5 py-2 hover:border-[#781E25]/65 hover:shadow-[0_4px_12px_rgba(120,30,37,0.10)] transition-all duration-200 shadow-[0_2px_6px_rgba(56,39,31,0.04)]"
                  >
                    <span className="font-gu-serif text-[14.5px] sm:text-[15.5px] font-medium text-[#38271F] group-hover:text-[#781E25] transition-colors text-left leading-snug">
                      {contact.name[lang]}
                    </span>
                    <span className="inline-flex items-center gap-1.5 shrink-0 rounded-full bg-[#781E25] border border-[#B89452]/65 px-2.5 py-1 font-gu-sans text-xs sm:text-[12.5px] font-semibold text-[#FFF4DE] shadow-[0_2px_6px_rgba(72,7,14,0.22)] group-hover:bg-[#5E151B] transition-colors">
                      <Phone className="w-3 h-3 text-[#E5C578] shrink-0" aria-hidden="true" />
                      <span className="whitespace-nowrap">{contact.phoneDisplay}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <p className="relative z-10 mt-3 pt-2.5 px-4 sm:px-6 border-t border-[#B89452]/25 font-gu-sans text-[11.5px] text-[#781E25]/82">
              {lang === 'gu'
                ? 'આપના સ્નેહભર્યા આગમનની હાર્દિક પ્રતીક્ષા'
                : 'Tap any number above to call our family directly'}
            </p>
          </div>
        </article>

        {/* Right Plaque: Mosal Paksh (Amreli) & Bhanej Paksh (Ambardi-Jam) */}
        <article
          className="relative h-full flex flex-col pt-3 transition-transform duration-300 ease-out md:hover:-translate-y-[2px]"
          aria-label={`${families.mosal.heading[lang]} & ${families.bhanej.heading[lang]}`}
        >
          <OrnamentalSideLabel text={lang === 'gu' ? 'મોસાળ · ભાણેજ' : 'Mosal · Bhanej'} />

          <div className="relative flex-1 flex flex-col justify-between text-center px-5 pt-7 pb-6 sm:px-7 sm:pt-8 sm:pb-7 lg:px-9 lg:pt-8 lg:pb-8">
            <HeritagePlaqueFrame orbitDelaySec={-2.7} enableOrbit={enableOrbit} />

            {/* Top Block: Mosal Paksh */}
            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <h3 className="font-gu-display text-[clamp(1.38rem,2.05vw,1.78rem)] font-bold text-[#781E25] leading-snug">
                  {lang === 'gu' ? 'મોસાળ પક્ષ' : 'Maternal Family'}
                </h3>
                <span className="inline-flex items-center rounded-full border border-[#B89452]/55 bg-[#F4EADB]/85 px-2.5 py-0.5 font-gu-sans text-[11.5px] font-semibold text-[#781E25]">
                  {lang === 'gu' ? 'અમરેલી' : 'Amreli'}
                </span>
              </div>

              <ul className="mt-2.5 divide-y divide-[#B89452]/20">
                {families.mosal.names.map((item, idx) => (
                  <li
                    key={idx}
                    className="py-1.5 font-gu-serif text-[14.5px] sm:text-[15.5px] font-medium text-[#38271F] flex items-center justify-center gap-2"
                  >
                    <span className="h-1.5 w-1.5 rotate-45 bg-[#B89452] shrink-0" aria-hidden="true" />
                    <span>{item[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <LotusHorizontalDivider widthClass="w-36 sm:w-44" className="my-3" />

            {/* Bottom Block: Bhanej Paksh */}
            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <h3 className="font-gu-display text-[clamp(1.32rem,1.9vw,1.68rem)] font-bold text-[#781E25] leading-snug">
                  {lang === 'gu' ? 'ભાણેજ પક્ષ' : 'Bhanej Family'}
                </h3>
                <span className="inline-flex items-center rounded-full border border-[#B89452]/55 bg-[#F4EADB]/85 px-2.5 py-0.5 font-gu-sans text-[11.5px] font-semibold text-[#781E25]">
                  {lang === 'gu' ? 'આંબરડી-જામ' : 'Ambardi-Jam'}
                </span>
              </div>

              <ul className="mt-2 divide-y divide-[#B89452]/20">
                {families.bhanej.names.map((item, idx) => (
                  <li
                    key={idx}
                    className="py-1.5 font-gu-serif text-[14.5px] sm:text-[15.5px] font-medium text-[#38271F] flex items-center justify-center gap-2"
                  >
                    <span className="h-1.5 w-1.5 rotate-45 bg-[#B89452] shrink-0" aria-hidden="true" />
                    <span>{item[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </div>

      {/* Full-Width Royal Tahuko & Lineage Plaque */}
      <article
        className="relative mt-6 sm:mt-8 flex flex-col pt-3"
        aria-label={families.tahuko.heading[lang]}
      >
        <OrnamentalSideLabel text={lang === 'gu' ? 'ટહુકો · વંશાવળી' : 'Tahuko · Lineage'} />

        <div className="relative text-center px-6 pt-7 pb-6 sm:px-8 sm:pt-8 sm:pb-7 lg:px-12">
          <HeritagePlaqueFrame orbitDelaySec={-1.5} enableOrbit={enableOrbit} />

          <div className="relative z-10 max-w-2xl mx-auto">
            <h3 className="font-gu-display text-[clamp(1.32rem,1.95vw,1.72rem)] font-bold text-[#781E25]">
              {families.tahuko.heading[lang]}
            </h3>

            <p className="mt-2 font-gu-serif text-[14.5px] sm:text-[16px] text-[#38271F] whitespace-pre-line leading-[1.78]">
              {families.tahuko.verse[lang]}
            </p>

            <div className="mt-3.5 inline-flex items-center justify-center rounded-full border border-[#B89452]/80 bg-[#781E25] px-5 py-1.5 font-gu-sans text-xs sm:text-sm font-semibold text-[#FFF4DE] shadow-[0_4px_12px_rgba(72,7,14,0.2)]">
              {families.tahuko.children[lang]}
            </div>

            <LotusHorizontalDivider widthClass="w-40 sm:w-52" className="my-3.5" />

            <p className="px-3 sm:px-6 font-gu-sans text-xs sm:text-[13.5px] font-medium text-[#38271F]/90 leading-relaxed">
              {families.lineageRoot[lang]}
            </p>
          </div>
        </div>
      </article>
    </div>
  );
};
