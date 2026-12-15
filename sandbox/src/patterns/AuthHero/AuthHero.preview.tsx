import { sample } from '../../components/shared/story';
import { AuthHero } from './AuthHero';

/** Shared sample for the AuthHero and AuthLayout stories (kept out of the story file: story files export only stories). */
type G = Record<string, unknown>;
export const heroSample = (g: G, tone: 'brand' | 'secondary') => (
  <AuthHero tone={tone} headline={sample(g, 'A Unified Hub for Smarter Strategic Assessments', 'منصة موحّدة لتقييمات استراتيجية أذكى')} description={sample(g, 'Nulyne Assessment empowers you to plan, run and analyse assessments in one place.', 'يمكّنك نولاين للتقييم من التخطيط للتقييمات وتنفيذها وتحليلها في مكان واحد.')} />
);
