import type { ChangeEvent, ComponentProps } from 'react';

import { cx } from '../../lib/cx.ts';
import { Icon } from '../core/Icon.tsx';
import { Kbd } from '../core/Kbd.tsx';
import './SearchBar.css';

interface SearchBarBaseProps {
  readonly placeholder?: string;
  /** Shortcut hint rendered as keycaps, e.g. "Cmd+K". Pass `''` to hide. */
  readonly shortcut?: string;
  /** Focused/active styling (e.g. while palette is open). */
  readonly open?: boolean;
  readonly className?: string;
}

/** Trigger mode: a button that opens a command palette. */
export type SearchBarTriggerProps = SearchBarBaseProps &
  Omit<ComponentProps<'button'>, keyof SearchBarBaseProps | 'children' | 'value' | 'onChange'> & {
    readonly value?: never;
    readonly onChange?: never;
  };

/** Live mode: a controlled text input. */
export type SearchBarLiveProps = SearchBarBaseProps &
  Omit<ComponentProps<'div'>, keyof SearchBarBaseProps | 'children' | 'onChange'> & {
    readonly value: string;
    readonly onChange: (e: ChangeEvent<HTMLInputElement>) => void;
    /** Accessible name for the input. Default: the placeholder. */
    readonly inputLabel?: string;
  };

export type SearchBarProps = SearchBarTriggerProps | SearchBarLiveProps;

const isLive = (p: SearchBarProps): p is SearchBarLiveProps => p.onChange !== undefined;

/** Header search — command-palette trigger by default; pass `value` + `onChange` for a live input. */
export function SearchBar(props: SearchBarProps) {
  const placeholder = props.placeholder ?? 'search the lab…';
  const shortcut = props.shortcut ?? 'Cmd+K';
  const cls = cx('r10-search', props.open === true && 'r10-search--open', props.className);
  const kbd = shortcut !== '' && (
    <span className="r10-search__kbd">
      <Kbd keys={shortcut} />
    </span>
  );
  if (isLive(props)) {
    const {
      placeholder: _p,
      shortcut: _s,
      open: _o,
      className: _c,
      value,
      onChange,
      inputLabel,
      ...rest
    } = props;
    return (
      <div className={cls} {...rest}>
        <Icon name="search" size={16} className="r10-search__icon" />
        <input
          className="r10-search__ph"
          type="search"
          placeholder={placeholder}
          aria-label={inputLabel ?? placeholder}
          value={value}
          onChange={onChange}
        />
        {kbd}
      </div>
    );
  }
  const { placeholder: _p, shortcut: _s, open: _o, className: _c, ...rest } = props;
  return (
    <button type="button" className={cls} {...rest}>
      <Icon name="search" size={16} className="r10-search__icon" />
      <span className="r10-search__ph">{placeholder}</span>
      {kbd}
    </button>
  );
}
