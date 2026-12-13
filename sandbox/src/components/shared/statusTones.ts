// Status and series tones shared by StatusLegendItem and StatusBarSegment (Figma 1673:984 / 1673:996). Plain data, no React.
export const statusTones = ['success', 'warning', 'attention', 'error', 'completed', 'neutral', 'severe', 'critical', 'major', 'moderate', 'low', 'series1', 'series2', 'series3'] as const;
export type StatusTone = (typeof statusTones)[number];
