import React from 'react';
import { type Language } from '../../config/weddingConfig';
import { type VenueFeedback } from '../../hooks/useVenueActions';
import { HeritageVenueFrame } from './HeritageVenueFrame';
import { VenueAddress } from './VenueAddress';
import { VenueActionButtons } from './VenueActionButtons';

interface VenueInformationPanelProps {
  lang: Language;
  enableOrbit?: boolean;
  locationCopied: boolean;
  addressCopied: boolean;
  feedback: VenueFeedback | null;
  onShareLocation: () => void;
  onCopyAddress: () => void;
}

export const VenueInformationPanel: React.FC<VenueInformationPanelProps> = ({
  lang,
  enableOrbit = true,
  locationCopied,
  addressCopied,
  feedback,
  onShareLocation,
  onCopyAddress,
}) => {
  return (
    <div className="venue-info-panel h-full">
      <HeritageVenueFrame
        className="h-full"
        surfaceClassName="p-6 sm:p-7 lg:p-8 flex flex-col justify-center"
        enableOrbit={enableOrbit}
        orbitDelaySec={0}
      >
        <div className="relative z-10 w-full">
          <VenueAddress lang={lang} />
          <VenueActionButtons
            lang={lang}
            locationCopied={locationCopied}
            addressCopied={addressCopied}
            feedback={feedback}
            onShareLocation={onShareLocation}
            onCopyAddress={onCopyAddress}
          />
        </div>
      </HeritageVenueFrame>
    </div>
  );
};
