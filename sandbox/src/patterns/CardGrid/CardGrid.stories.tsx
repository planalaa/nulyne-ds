import type React from 'react';
import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { CardGrid } from './CardGrid';
import { CardGridSample } from './CardGrid.preview';
import { figmaVariants } from './CardGrid.variants';

const meta = preview.meta({ title: 'Patterns/Containers/CardGrid', component: CardGrid, args: { children: null }, render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-content-width)' }}><CardGridSample columns={3} t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** Both Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={{ inlineSize: 'var(--sandbox-content-width)' }}><CardGridSample columns={p.columns} t={(en, ar) => sample(globals, en, ar)} /></div>} /> });

/** LibraryTemplate (pillarLibrary, modelsLibrary): 3 columns in 1358, gap space.lg → cards 436 (Figma 14 Dec fix: 437 dropped a column). */
export const LibraryThreeColumns = meta.story({ render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-grid-library-width)' }}><CardGridSample columns={3} count={6} t={(en, ar) => sample(globals, en, ar)} /></div> });

/** DetailTemplate workshop cases: 2 columns in 1342, cards gap overridden to space.md → cards 663 (Figma 14 Dec fix: 664 dropped a column). */
export const WorkshopTwoColumnsGap16 = meta.story({ render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-grid-workshop-width)' }}><CardGridSample columns={2} count={6} style={{ '--_gap': 'var(--nl-space-md)' } as React.CSSProperties} t={(en, ar) => sample(globals, en, ar)} /></div> });
