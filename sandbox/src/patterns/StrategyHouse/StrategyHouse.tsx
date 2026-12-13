import { Eye, Flag, Heart, Landmark, Rocket, Target, Wrench, type LucideIcon } from 'lucide-react';
import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import { GoalCell } from '../GoalCell';
import { GoalColumn } from '../GoalColumn';
import { LevelLabel } from '../LevelLabel';
import { VisionRoof } from '../VisionRoof';
import './StrategyHouse.css';

export interface StrategyHouseProps extends HTMLAttributes<HTMLElement> {
  vision: ReactNode;
  missions: string[];
  pillars: { label: string; goals: string[] }[];
  initiatives: { title: string; icon: LucideIcon; items: string[] }[];
  enablers: string[];
  values: string[];
  /** Tier names (Vision, Missions, Pillars, Goals, Initiatives, Enablers, Values). */
  levels: [string, string, string, string, string, string, string];
}

/** Handoff §18 Strategy House: level labels on the start, the temple on the end; each tier a list. */
export function StrategyHouse({ vision, missions, pillars, initiatives, enablers, values, levels, className, ...rest }: StrategyHouseProps) {
  const icons = [Eye, Flag, Landmark, Target, Rocket, Wrench, Heart];
  const tier = (i: number, body: ReactNode, mod: string) => (
    <>
      <LevelLabel className="nl-strategy-house__label" label={levels[i]} icon={icons[i]} />
      <div className={cx('nl-strategy-house__tier', `nl-strategy-house__tier--${mod}`)} role="group" aria-label={levels[i]}>{body}</div>
    </>
  );
  return (
    <section className={cx('nl-strategy-house', className)} {...rest}>
      {tier(0, <VisionRoof className="nl-strategy-house__roof" vision={vision} />, 'vision')}
      {tier(1, <ul className="nl-strategy-house__tiles">{missions.map((m) => <li key={m}>{m}</li>)}</ul>, 'missions')}
      {tier(2, <ul className="nl-strategy-house__tiles nl-strategy-house__tiles--pillars">{pillars.map((p) => <li key={p.label}>{p.label}</li>)}</ul>, 'pillars')}
      {tier(3, <div className="nl-strategy-house__goals">{pillars.map((p) => <GoalColumn key={p.label} label={p.label}>{p.goals.map((g) => <GoalCell key={g}>{g}</GoalCell>)}</GoalColumn>)}</div>, 'goals')}
      {tier(4, <div className="nl-strategy-house__groups">{initiatives.map(({ title, icon: Icon, items }) => (
        <div key={title} className="nl-strategy-house__group">
          <h4 className="nl-strategy-house__group-title"><Icon aria-hidden="true" />{title}</h4>
          <ul className="nl-strategy-house__tiles nl-strategy-house__tiles--small">{items.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      ))}</div>, 'initiatives')}
      {tier(5, <ul className="nl-strategy-house__tiles">{enablers.map((e) => <li key={e}>{e}</li>)}</ul>, 'enablers')}
      {tier(6, <ul className="nl-strategy-house__tiles nl-strategy-house__tiles--values">{values.map((v) => <li key={v}>{v}</li>)}</ul>, 'values')}
    </section>
  );
}
