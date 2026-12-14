import {useLayoutEffect, useRef} from 'react';

export function useDialog(open: boolean, close: () => void) {
  const panel = useRef<HTMLDivElement>(null);
  const closeRef = useRef(close);
  useLayoutEffect(() => { closeRef.current = close; });
  useLayoutEffect(() => {
    const element = panel.current;
    if (!open || !element) return;
    const trigger = document.activeElement;
    const controls = () => Array.from(element.querySelectorAll<HTMLElement>(
      'button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href], [tabindex="0"]'
    )).filter(node => node.getClientRects().length > 0);
    (controls()[0] ?? element).focus();
    function keydown(event: KeyboardEvent) {
      if (event.key === 'Escape') {event.preventDefault(); closeRef.current(); return;}
      if (event.key !== 'Tab') return;
      const items = controls();
      const first = items[0], last = items[items.length - 1];
      if (!element?.contains(document.activeElement) || document.activeElement === (event.shiftKey ? first : last)) {
        event.preventDefault();
        (event.shiftKey ? last : first)?.focus();
      }
    }
    document.addEventListener('keydown', keydown);
    return () => {
      document.removeEventListener('keydown', keydown);
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus();
    };
  }, [open]);
  return panel;
}
