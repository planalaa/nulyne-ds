import { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import buttonCss from './button.css?raw';
import { ComponentsPage } from './ComponentsPage';
import { PatternsPage } from './PatternsPage';
import { AssessmentHistory } from './screens/AssessmentHistory';
import { chain, light, noToken, px, semanticNames, type Theme } from './tokens';

type Dir = 'ltr' | 'rtl';

const v = (name: string) => `var(--${name})`;

// Line height per font size, from the Figma text styles that use that size
// (English, and Arabic where it differs: +4px from 24px up). 72px has no text style.
const LINE_HEIGHT_EN: Record<number, number> = { 10: 16, 11: 16, 12: 16, 13: 20, 14: 20, 16: 24, 18: 24, 20: 28, 24: 32, 30: 40, 36: 44, 48: 60, 60: 72, 80: 96 };
const LINE_HEIGHT_AR: Record<number, number> = { ...LINE_HEIGHT_EN, 24: 36, 30: 44, 36: 48, 48: 64, 60: 76 };
const lineHeight = (lh: number | undefined) => (lh ? v(`nl-font-line-height-${lh}`) : 'var(--sandbox-line-height-72)');

const SAMPLE_EN = 'Strategy and insights';
const SAMPLE_AR = 'الاستراتيجية والرؤى';

const COLOUR_GROUPS: { title: string; prefix: string; kind: 'bg' | 'text' | 'icon' | 'border' }[] = [
  { title: 'bg', prefix: 'nl-bg-', kind: 'bg' },
  { title: 'text', prefix: 'nl-text-', kind: 'text' },
  { title: 'icon', prefix: 'nl-icon-', kind: 'icon' },
  { title: 'border', prefix: 'nl-border-', kind: 'border' },
];

const BUTTON_TOKENS = [
  'nl-bg-primary',
  'nl-bg-primary-hover',
  'nl-bg-primary-pressed',
  'nl-text-on-primary',
  'nl-radius-sm',
  'nl-control-height-md',
  'nl-button-padding-inline-start-md',
  'nl-button-padding-inline-end-md',
  'nl-space-2xs',
  'nl-bg-surface',
  'nl-border-focus',
  'nl-font-family-poppins',
  'nl-font-family-ibm-plex-sans-arabic',
  'nl-font-size-14',
  'nl-font-weight-regular',
  'nl-font-line-height-20',
];

function computed(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim();
}

type Route = 'tokens' | 'components' | 'patterns';
const routeFromHash = (): Route => (location.hash === '#components' ? 'components' : location.hash === '#patterns' ? 'patterns' : 'tokens');

/** Screens render alone (their own landmarks): #screen-history?dir=rtl&theme=dark */
function ScreenRoute() {
  const params = new URLSearchParams(location.hash.split('?')[1] ?? '');
  const dir = params.get('dir') === 'rtl' ? 'rtl' : 'ltr';
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = params.get('theme') === 'dark' ? 'dark' : 'light';
    document.documentElement.dir = dir;
    document.documentElement.lang = dir === 'rtl' ? 'ar' : 'en';
  });
  return <AssessmentHistory isRtl={dir === 'rtl'} />;
}

export function App() {
  return location.hash.startsWith('#screen-history') ? <ScreenRoute /> : <SandboxApp />;
}

function SandboxApp() {
  const [theme, setTheme] = useState<Theme>('light');
  const [dir, setDir] = useState<Dir>('ltr');
  const [route, setRoute] = useState<Route>(routeFromHash);
  const [, setRenderKey] = useState(0);

  useEffect(() => {
    const onHash = () => setRoute(routeFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dir = dir;
    setRenderKey((k) => k + 1); // re-read computed values after the switch
  }, [theme, dir]);

  return (
    <main className="page">
      <header className="page-header">
        <div className="toolbar">
          <nav className="toggle-group" aria-label="Sandbox pages">
            <a className="toggle" href="#tokens" aria-current={route === 'tokens' ? 'page' : undefined}>
              Tokens
            </a>
            <a className="toggle" href="#components" aria-current={route === 'components' ? 'page' : undefined}>
              Components
            </a>
            <a className="toggle" href="#patterns" aria-current={route === 'patterns' ? 'page' : undefined}>
              Patterns
            </a>
          </nav>
          <div className="toolbar" role="toolbar" aria-label="Preview settings">
            <div className="toggle-group" role="group" aria-label="Theme">
              {(['light', 'dark'] as const).map((t) => (
                <button key={t} type="button" className="toggle" aria-pressed={theme === t} onClick={() => setTheme(t)}>
                  {t === 'light' ? 'Light' : 'Dark'}
                </button>
              ))}
            </div>
            <div className="toggle-group" role="group" aria-label="Direction">
              {(['ltr', 'rtl'] as const).map((d) => (
                <button key={d} type="button" className="toggle" aria-pressed={dir === d} onClick={() => setDir(d)}>
                  {d.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>
      {route === 'components' ? <ComponentsPage /> : route === 'patterns' ? <PatternsPage /> : <TokensPage theme={theme} dir={dir} />}
    </main>
  );
}

function TokensPage({ theme, dir }: { theme: Theme; dir: Dir }) {
  const fontSizes = useMemo(
    () => [...light.keys()].filter((n) => /^nl-font-size-\d+$/.test(n)).sort((a, b) => px(light.get(a)!.value) - px(light.get(b)!.value)),
    [],
  );
  const fontWeights = useMemo(
    () => [...light.keys()].filter((n) => n.startsWith('nl-font-weight-')).sort((a, b) => px(light.get(a)!.value) - px(light.get(b)!.value)),
    [],
  );
  const spaces = semanticNames.filter((n) => n.startsWith('nl-space-'));
  const radii = semanticNames.filter((n) => n.startsWith('nl-radius-'));

  return (
    <>
      <h1 className="page-title">Tokens</h1>
      <p className="lead">
        A preview of the generated CSS (build/css/tokens.css and tokens.dark.css). Not product code: front-end builds the real components.
      </p>

      <section className="section" aria-labelledby="colours">
        <h2 id="colours" className="section-title">Semantic colours</h2>
        <p className="note">Names read from tokens.dark.css (the Semantic tokens); values are what the browser resolves now ({theme}).</p>
        {COLOUR_GROUPS.map((g) => {
          const names = semanticNames.filter((n) => n.startsWith(g.prefix) && !n.startsWith('nl-border-width-'));
          return (
            <div key={g.title} className="scale">
              <h3 className="group-title">
                {g.title} ({names.length})
              </h3>
              <div className="swatch-grid">
                {names.map((n) => (
                  <div key={n} className="swatch" title={light.get(n)?.note}>
                    <Chip name={n} kind={g.kind} />
                    <div className="swatch-text">
                      <span className="mono">--{n}</span>
                      <span className="mono value">{computed(n)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      <section className="section" aria-labelledby="type">
        <h2 id="type" className="section-title">Type</h2>
        <p className="note">
          From the font primitives. Line height from the Figma text style that uses each size. Text styles aren't tokens yet (proposal in docs/tokens.md).
        </p>
        <h3 className="group-title">Sizes (Regular)</h3>
        <div className="type-table">
          {fontSizes.map((n) => {
            const size = px(light.get(n)!.value);
            const lhEn = LINE_HEIGHT_EN[size];
            const lhAr = LINE_HEIGHT_AR[size];
            return (
              <div key={n} className="type-row">
                <span className="mono">
                  --{n} · {size}/{lhEn ?? '—'}
                  {lhAr !== lhEn ? ` (ar ${lhAr})` : ''}
                  {!lhEn && <> <span className="badge-no-token">no token</span></>}
                </span>
                <span className="type-sample" lang="en" style={{ fontFamily: v('nl-font-family-poppins'), fontSize: v(n), lineHeight: lineHeight(lhEn), fontWeight: v('nl-font-weight-regular') }}>
                  {SAMPLE_EN}
                </span>
                <span className="type-sample" lang="ar" dir="rtl" style={{ fontFamily: v('nl-font-family-ibm-plex-sans-arabic'), fontSize: v(n), lineHeight: lineHeight(lhAr), fontWeight: v('nl-font-weight-regular') }}>
                  {SAMPLE_AR}
                </span>
              </div>
            );
          })}
        </div>
        <h3 className="group-title">Weights (16/24)</h3>
        <div className="type-table">
          {fontWeights.map((n) => (
            <div key={n} className="type-row">
              <span className="mono">
                --{n} · {light.get(n)!.value}
              </span>
              <span className="type-sample" lang="en" style={{ fontFamily: v('nl-font-family-poppins'), fontSize: v('nl-font-size-16'), lineHeight: v('nl-font-line-height-24'), fontWeight: v(n) }}>
                {SAMPLE_EN}
              </span>
              <span className="type-sample" lang="ar" dir="rtl" style={{ fontFamily: v('nl-font-family-ibm-plex-sans-arabic'), fontSize: v('nl-font-size-16'), lineHeight: v('nl-font-line-height-24'), fontWeight: v(n) }}>
                {SAMPLE_AR}
              </span>
            </div>
          ))}
        </div>
        <p className="note">Arabic sample text is our own, for preview only.</p>
      </section>

      <section className="section" aria-labelledby="spacing">
        <h2 id="spacing" className="section-title">Spacing</h2>
        <div className="scale">
          {spaces
            .slice()
            .sort((a, b) => px(computed(a)) - px(computed(b)))
            .map((n) => (
              <div key={n} className="scale-row">
                <span className="mono">
                  --{n} · {computed(n)}
                </span>
                <div className="space-bar" style={{ inlineSize: v(n) }} />
              </div>
            ))}
        </div>
      </section>

      <section className="section" aria-labelledby="radius">
        <h2 id="radius" className="section-title">Radius</h2>
        <div className="radius-grid">
          {radii.map((n) => (
            <div key={n} className="radius-item">
              <div className="radius-box" style={{ borderRadius: v(n) }} />
              <span className="mono">--{n}</span>
              <span className="mono value">{computed(n)}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="button">
        <h2 id="button" className="section-title">Button (primary, md)</h2>
        <p className="note">Hover, press, or Tab to it for the focus ring. Matches Button 51:980 in Figma.</p>
        <div className="button-demo">
          <div className="button-stage">
            <button type="button" className="nl-token-button" lang={dir === 'rtl' ? 'ar' : 'en'}>
              {dir === 'rtl' ? 'حفظ' : 'Save'}
            </button>
            <pre className="code mono">{buttonCss.trim()}</pre>
          </div>
          <div className="button-stage">
            <h3 className="group-title">Token chains ({theme})</h3>
            <ul className="chain-list">
              {BUTTON_TOKENS.map((n) => (
                <li key={n} className="mono">
                  {chain(n, theme).join('  →  ')}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="no-token">
        <h2 id="no-token" className="section-title">No token</h2>
        <p className="note">Raw values the sandbox needs that have no NuLyne token yet. Each is written once, in sandbox/src/no-token.css.</p>
        <ul className="no-token-list">
          {noToken.map((d) => (
            <li key={d.name}>
              <span className="badge-no-token">no token</span> <span className="mono">--{d.name}: {d.value}</span>
              <div className="note">{d.note.replace(/^no token:\s*/, '')}</div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function Chip({ name, kind }: { name: string; kind: 'bg' | 'text' | 'icon' | 'border' }) {
  if (kind === 'bg') return <span className="chip" style={{ backgroundColor: v(name) }} aria-hidden="true" />;
  if (kind === 'text') return <span className="chip" style={{ color: v(name) }} aria-hidden="true">Aa</span>;
  if (kind === 'border') return <span className="chip chip-border" style={{ borderColor: v(name) }} aria-hidden="true" />;
  return (
    <span className="chip" aria-hidden="true">
      {/* Lucide-style check icon: viewBox and path are icon art, not layout values. */}
      <svg viewBox="0 0 24 24" className="chip-icon" fill="none" stroke={v(name)} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M8 12l3 3 5-6" />
      </svg>
    </span>
  );
}
