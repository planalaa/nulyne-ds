import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { AvatarStatus } from './AvatarStatus';
import { figmaVariants } from './AvatarStatus.variants';

const meta = preview.meta({ title: 'Components/Avatar/AvatarStatus', component: AvatarStatus, args: { status: 'online' } });

export const Default = meta.story({});
/** Both Figma variants. */
export const AllVariants = meta.story({ render: () => <VariantMatrix variants={figmaVariants} render={(p) => <AvatarStatus {...p} />} /> });
export const Online = meta.story({ args: { status: 'online' } });
export const Offline = meta.story({ args: { status: 'offline' } });
