import * as React from "react"

/*
 * A tiny client-side router: pages change through history.pushState, so moving between screens swaps the page
 * without reloading the app (sidebar, theme and toasts stay as they are).
 */

const CHANGE = "spur:navigate"

export function navigate(to: string, { replace = false }: { replace?: boolean } = {}) {
  if (to === window.location.pathname + window.location.search) return
  if (replace) window.history.replaceState(null, "", to)
  else window.history.pushState(null, "", to)
  window.dispatchEvent(new Event(CHANGE))
}

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange)
  window.addEventListener(CHANGE, onChange)
  return () => {
    window.removeEventListener("popstate", onChange)
    window.removeEventListener(CHANGE, onChange)
  }
}

const snapshot = () => window.location.pathname + window.location.search

/** The current path and query; re-renders when either changes. */
export function useLocation() {
  const href = React.useSyncExternalStore(subscribe, snapshot)
  const url = new URL(href, window.location.origin)
  return { href, pathname: url.pathname, search: url.search }
}

/** Turns plain clicks on in-app links (<a href="/home/…">) into router navigation instead of a page load. */
export function useInterceptLinks(prefix = "/home") {
  React.useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element | null)?.closest?.("a[href]")
      if (!(a instanceof HTMLAnchorElement) || (a.target && a.target !== "_self") || a.hasAttribute("download")) return
      const url = new URL(a.href)
      if (url.origin !== window.location.origin || !url.pathname.startsWith(prefix)) return
      e.preventDefault()
      navigate(url.pathname + url.search)
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [prefix])
}
