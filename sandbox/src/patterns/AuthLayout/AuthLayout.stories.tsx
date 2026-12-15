import preview from '../../../.storybook/preview';
import { Button } from '../../components/Button';
import { TextInput } from '../../components/TextInput';
import { sample } from '../../components/shared/story';
import { heroSample } from '../AuthHero/AuthHero.preview';
import { AuthLayout } from './AuthLayout';

type G = Record<string, unknown>;
const layout = (g: G) => (
  <AuthLayout hero={heroSample(g, 'brand')}>
    <h1 style={{ margin: '0 0 var(--nl-space-lg)', fontSize: 'var(--nl-font-size-24)' }}>{sample(g, 'Welcome Back', 'مرحباً بعودتك')}</h1>
    <div style={{ display: 'grid', gap: 'var(--nl-space-md)' }}>
      <TextInput size="lg" label={sample(g, 'Email', 'البريد الإلكتروني')} />
      <TextInput size="lg" label={sample(g, 'Password', 'كلمة المرور')} />
      <Button size="lg">{sample(g, 'Sign in', 'تسجيل الدخول')}</Button>
    </div>
  </AuthLayout>
);
const meta = preview.meta({ title: 'Patterns/Layout/AuthLayout', component: AuthLayout, parameters: { layout: 'fullscreen' }, args: { hero: null, children: null }, render: (_a, { globals }) => layout(globals) });
export const Default = meta.story({});
/** The only Figma variant (dir only). */
export const AllVariants = meta.story({});
