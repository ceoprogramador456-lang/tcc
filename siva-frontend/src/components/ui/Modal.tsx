import { useEffect, useId, useRef } from 'react';
import type { ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { X } from 'lucide-react';

import { cn } from '../../utils/cn';
import { IconButton } from './IconButton';

interface ModalProps {
  open: boolean;
  title: string;
  description?: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  /**
   * `center` (padrão): diálogo no centro da tela. `right`: painel lateral colado à direita, de
   * altura total, usado para criar e editar registros sem perder a lista de vista.
   */
  placement?: 'center' | 'right';
}

const SIZES: Record<NonNullable<ModalProps['size']>, string> = {
  sm: 'max-w-md',
  md: 'max-w-xl',
  lg: 'max-w-3xl',
};

/* No painel lateral as larguras são menores: ele divide a tela com a lista. */
const PANEL_SIZES: Record<NonNullable<ModalProps['size']>, string> = {
  sm: 'max-w-md',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
};

export function Modal({
  open,
  title,
  description,
  onClose,
  children,
  footer,
  size = 'md',
  placement = 'center',
}: ModalProps) {
  const isPanel = placement === 'right';
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') onCloseRef.current();
      if (event.key !== 'Tab') return;
      const panel = panelRef.current;
      const focusable = panel?.querySelectorAll<HTMLElement>(
        'button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href], [tabindex="0"]',
      );
      const elements = Array.from(focusable ?? []).filter(
        (element) => element.getClientRects().length > 0,
      );
      const first = elements[0];
      const last = elements.at(-1);
      if (!first || !last) {
        event.preventDefault();
        panel?.focus();
        return;
      }
      if (
        event.shiftKey &&
        (document.activeElement === first || document.activeElement === panel)
      ) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === last || document.activeElement === panel)
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    panelRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open ? (
        <div
          className={cn(
            'fixed inset-0 z-50 flex',
            isPanel
              ? 'justify-end overflow-hidden'
              : 'items-end justify-center overflow-y-auto p-0 sm:items-center sm:p-6',
          )}
        >
          <motion.div
            className="fixed inset-0 bg-scrim"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={description ? descriptionId : undefined}
            tabIndex={-1}
            initial={
              prefersReducedMotion
                ? false
                : isPanel
                  ? { opacity: 0, x: 24 }
                  : { opacity: 0, y: 8, scale: 0.98 }
            }
            animate={isPanel ? { opacity: 1, x: 0 } : { opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? undefined
                : isPanel
                  ? { opacity: 0, x: 12 }
                  : { opacity: 0, y: 4, scale: 0.98 }
            }
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              'relative z-10 w-full border-line bg-paper shadow-strong outline-none',
              isPanel
                ? 'flex h-dvh flex-col border-l'
                : 'my-auto rounded-t-lg border sm:rounded-lg',
              isPanel ? PANEL_SIZES[size] : SIZES[size],
            )}
          >
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-line-light px-5 py-4">
              <div>
                <h2 id={titleId} className="text-lg font-medium text-ink">
                  {title}
                </h2>
                {description ? (
                  <p id={descriptionId} className="mt-1 text-base text-ink-tertiary">
                    {description}
                  </p>
                ) : null}
              </div>

              <IconButton onClick={onClose} aria-label="Fechar">
                <X className="size-4" aria-hidden="true" />
              </IconButton>
            </div>

            <div className={cn('overflow-y-auto px-5 py-5', isPanel ? 'min-h-0 flex-1' : 'max-h-[70vh]')}>
              {children}
            </div>

            {footer ? (
              <div className="flex shrink-0 flex-col-reverse gap-2 border-t border-line-light px-5 py-4 sm:flex-row sm:justify-end">
                {footer}
              </div>
            ) : null}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
