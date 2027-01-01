import { useEffect } from 'react'
import type { RefObject } from 'react'

const FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[contenteditable="true"]',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

export function useFocusTrap(
  active: boolean,
  dialogRef: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    if (!active) return
    const dialog = dialogRef.current
    if (!dialog) return
    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null
    const getFocusable = () =>
      Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (element) =>
          element.getAttribute('aria-hidden') !== 'true' &&
          element.getClientRects().length > 0 &&
          getComputedStyle(element).visibility !== 'hidden',
      )
    const isTopDialog = () => {
      const dialogs = document.querySelectorAll<HTMLElement>(
        '[role="dialog"][aria-modal="true"]',
      )
      return dialogs.item(dialogs.length - 1) === dialog
    }
    const focusFirst = () => {
      const first = getFocusable().at(0)
      const target = first || dialog
      target.focus()
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab' || !isTopDialog()) return
      const focusable = getFocusable()
      if (focusable.length === 0) {
        event.preventDefault()
        dialog.focus()
        return
      }
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const current = document.activeElement
      if (
        event.shiftKey &&
        (current === first || current === dialog || !dialog.contains(current))
      ) {
        event.preventDefault()
        last.focus()
      } else if (
        !event.shiftKey &&
        (current === last || current === dialog || !dialog.contains(current))
      ) {
        event.preventDefault()
        first.focus()
      }
    }

    focusFirst()
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      if (previousFocus?.isConnected) previousFocus.focus()
    }
  }, [active, dialogRef])
}
