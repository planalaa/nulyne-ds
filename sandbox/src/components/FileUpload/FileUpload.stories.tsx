import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { FileUpload } from './FileUpload';
import { figmaVariants } from './FileUpload.variants';

const width = { inlineSize: 'var(--nl-filter-bar-search-max-width)' };
type G = Record<string, unknown>;
const copy = (g: G) => ({
  title: sample(g, 'Drop files here to upload', 'اسحب الملفات وأفلتها هنا للرفع'),
  hint: sample(g, 'PDF, PNG, JPG, DOCX — up to 10 files', '\u200FPDF أو PNG أو JPG أو DOCX — حتى 10 ملفات'),
  error: sample(g, 'This file type is not supported. Use PDF, PNG, JPG or DOCX.', 'هذا النوع من الملفات غير مدعوم. استخدم PDF أو PNG أو JPG أو DOCX.'),
});

const meta = preview.meta({
  title: 'Components/FileUpload/FileUpload',
  component: FileUpload,
  render: (args, { globals }) => { const c = copy(globals); return <div style={width}><FileUpload {...args} title={c.title} hint={c.hint} /></div>; },
});

export const Default = meta.story({});
/** Every Figma variant (without dir): state. dragOver is forced with data-nl-state. */
export const AllVariants = meta.story({
  render: (_a, { globals }) => {
    const c = copy(globals);
    return <VariantMatrix variants={figmaVariants} render={(p) => <div style={width}><FileUpload title={c.title} hint={c.hint} error={p.hasError ? c.error : undefined} /></div>} />;
  },
});
export const Error = meta.story({ render: (_a, { globals }) => { const c = copy(globals); return <div style={width}><FileUpload title={c.title} hint={c.hint} error={c.error} /></div>; } });
