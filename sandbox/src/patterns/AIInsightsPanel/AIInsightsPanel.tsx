import { BrainCircuit, RefreshCw, Sparkles, WandSparkles, type LucideIcon } from 'lucide-react';
import { useId, type HTMLAttributes, type ReactNode } from 'react';
import { Button } from '../../components/Button';
import { FeaturedIcon } from '../../components/FeaturedIcon';
import { cx } from '../../components/shared/cx';
import type { AIInsightsPanelVariantProps } from './AIInsightsPanel.variants';
import './AIInsightsPanel.css';

type Section = { label: ReactNode; content: ReactNode };

export interface AIInsightsPanelProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Figma `layout`: sections stacked (vertical) or side by side (horizontal). */
  layout?: AIInsightsPanelVariantProps['layout'];
  /** Figma `title` / `titleAr` (h2). */
  title: ReactNode;
  /** Figma `hasMeta` + `meta`. */
  meta?: ReactNode;
  /** Figma `hasRegenerate`: the label of the Regenerate button. */
  regenerateLabel?: string;
  onRegenerate?: () => void;
  /** Figma `hasSummary` + `summaryLabel` / `summary`. */
  summary?: Section;
  /** Figma `hasInsights` + `insightsLabel` + `insights` slot. */
  insights?: Section;
  /** Figma `hasRecommendations` + `recommendationsLabel` + `recommendations` slot. */
  recommendations?: Section;
}

/** The AI insights block on dashboards: summary, insights and recommendations, each under an accent icon. */
export function AIInsightsPanel({ layout = 'vertical', title, meta, regenerateLabel, onRegenerate, summary, insights, recommendations, className, ...rest }: AIInsightsPanelProps) {
  const id = useId();
  const section = (s: Section | undefined, icon: LucideIcon, key: string) => s && (
    <section key={key} className="nl-ai-insights__section" aria-labelledby={`${id}-${key}`}>
      <h3 id={`${id}-${key}`} className="nl-ai-insights__heading"><FeaturedIcon icon={icon} tone="accent" />{s.label}</h3>
      <div className="nl-ai-insights__content">{s.content}</div>
    </section>
  );
  return (
    <section aria-labelledby={id} className={cx('nl-ai-insights', `nl-ai-insights--${layout}`, className)} {...rest}>
      <div className="nl-ai-insights__header">
        <div className="nl-ai-insights__title-block">
          <h2 id={id} className="nl-ai-insights__title">{title}</h2>
          {meta && <p className="nl-ai-insights__meta">{meta}</p>}
        </div>
        {regenerateLabel && <Button variant="secondary" size="sm" leadingIcon={RefreshCw} onClick={onRegenerate}>{regenerateLabel}</Button>}
      </div>
      <div className="nl-ai-insights__sections">
        {section(summary, Sparkles, 'summary')}
        {section(insights, BrainCircuit, 'insights')}
        {section(recommendations, WandSparkles, 'recommendations')}
      </div>
    </section>
  );
}
