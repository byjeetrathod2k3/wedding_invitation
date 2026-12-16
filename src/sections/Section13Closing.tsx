import React from 'react';
import type { Language } from '../config/weddingConfig';
import { WeddingClosingSection } from '../components/closing/WeddingClosingSection';

interface Section13ClosingProps {
  lang: Language;
}

export const Section13Closing: React.FC<Section13ClosingProps> = ({ lang }) => {
  return <WeddingClosingSection lang={lang} />;
};
