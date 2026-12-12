import preview from '../../.storybook/preview';
import '../button.css';

// Not a component: checks that the toolbar (Light/Dark, LTR/RTL), tokens and fonts reach the stories.
// Delete once batch 1 has real stories.
function ToolbarCheck() {
  return (
    <div>
      <p>English text · نص عربي</p>
      <button type="button" className="nl-button">
        Save
      </button>
    </div>
  );
}

const meta = preview.meta({ title: 'Setup/Toolbar check', component: ToolbarCheck });

export const Default = meta.story({});
export const Hover = meta.story({ parameters: { pseudo: { hover: true } } });
export const FocusVisible = meta.story({ parameters: { pseudo: { focusVisible: true } } });
export const Pressed = meta.story({ parameters: { pseudo: { active: true } } });
