'use client';

import React, {
  Children,
  cloneElement,
  useEffect,
  useId,
  useState,
} from 'react';
import { AnimatePresence, motion, Transition, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

export type AnimatedBackgroundProps = {
  children:
    | React.ReactElement<{ 'data-id': string }>[]
    | React.ReactElement<{ 'data-id': string }>;
  defaultValue?: string;
  value?: string;
  onValueChange?: (newActiveId: string | null) => void;
  className?: string;
  transition?: Transition;
  enableHover?: boolean;
};

export function AnimatedBackground({
  children,
  defaultValue,
  value,
  onValueChange,
  className,
  transition,
  enableHover = false,
}: AnimatedBackgroundProps) {
  const [internalActiveId, setInternalActiveId] = useState<string | null>(
    defaultValue ?? null
  );
  const uniqueId = useId();
  const shouldReduceMotion = useReducedMotion();

  const activeId = value !== undefined ? value : internalActiveId;

  const handleSetActiveId = (id: string | null) => {
    if (value === undefined) {
      setInternalActiveId(id);
    }
    if (onValueChange) {
      onValueChange(id);
    }
  };

  useEffect(() => {
    if (defaultValue !== undefined && value === undefined) {
      setInternalActiveId(defaultValue);
    }
  }, [defaultValue, value]);

  return Children.map(children, (child: React.ReactElement<Record<string, unknown>>, index) => {
    const id = child.props['data-id'] as string;

    const interactionProps = enableHover
      ? {
          onMouseEnter: () => handleSetActiveId(id),
          onMouseLeave: () => handleSetActiveId(defaultValue ?? value ?? null),
        }
      : {
          onClick: () => handleSetActiveId(id),
        };

    return cloneElement(
      child,
      {
        key: child.key ?? index,
        className: cn('relative inline-flex', child.props.className as string | undefined),
        'data-checked': activeId === id ? 'true' : 'false',
        ...interactionProps,
      },
      <>
        <AnimatePresence initial={false}>
          {activeId === id && (
            <motion.div
              layoutId={`background-${uniqueId}`}
              className={cn('absolute inset-0 pointer-events-none', className)}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : transition ?? { type: 'spring', bounce: 0.2, duration: 0.3 }
              }
              initial={{ opacity: shouldReduceMotion ? 1 : 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: shouldReduceMotion ? 1 : 0 }}
            />
          )}
        </AnimatePresence>
        <span className="relative z-10 inline-flex items-center gap-1.5">
          {child.props.children as React.ReactNode}
        </span>
      </>
    );
  });
}
