import React from 'react';
import { type Language } from '../config/weddingConfig';
import { WeddingVenueSection } from '../components/venue/WeddingVenueSection';

interface Section12VenueProps {
  lang: Language;
}

export const Section12Venue: React.FC<Section12VenueProps> = ({ lang }) => {
  return <WeddingVenueSection lang={lang} />;
};
