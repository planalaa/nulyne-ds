import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { FileItem } from './FileItem';
import { figmaVariants } from './FileItem.variants';

type G = Record<string, unknown>;
const width = { inlineSize: 'var(--nl-filter-bar-search-max-width)' };
const meta_ = (g: G, s: string) => (s === 'uploaded' ? sample(g, '428 KB', '428 ك.ب') : s === 'uploading' ? sample(g, 'Uploading… 60%', 'جارٍ الرفع… 60%') : sample(g, 'Upload failed. Try again.', 'فشل الرفع. حاول مرة أخرى.'));

const meta = preview.meta({ title: 'Components/File upload/FileItem', component: FileItem, args: { status: 'uploaded', fileName: 'evidence-policy-2026.pdf', progress: 60 }, render: (args, { globals }) => <div style={width}><FileItem {...args} meta={meta_(globals, args.status ?? 'uploaded')} /></div> });
export const Default = meta.story({});
/** All 3 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={width}><FileItem {...p} fileName="evidence-policy-2026.pdf" progress={60} meta={meta_(globals, p.status)} /></div>} /> });
export const Uploading = meta.story({ args: { status: 'uploading' } });
export const Error = meta.story({ args: { status: 'error' } });
