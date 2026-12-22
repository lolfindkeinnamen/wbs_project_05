import type { ReactNode } from "react";
// Shared header shell: design only, no routing or auth logic.
//
// Props:
//   nav      Your navigation items as <li> elements, each wrapping a link.
//            They are shown in the bar on desktop and in the hamburger menu
//            on mobile. Links that get the class "active" are highlighted.
//   actions  Anything for the right-hand side, e.g. the signed-in user's
//            name/avatar and a sign-out button, or sign-in/sign-up links.
type AppHeaderProps = {
  nav?: ReactNode;
  actions?: ReactNode;
};
function closeMenu() {
  // The mobile menu stays open while it has focus; dropping focus closes it.
  if (document.activeElement instanceof HTMLElement) {
  document.activeElement.blur();
}
}

export default function AppHeader({ nav, actions }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6">
      <div className="navbar glass rounded-box mx-auto max-w-6xl gap-2 px-3">
        <div className="navbar-start gap-1">
          {nav && (
            <div className="dropdown md:hidden">
              <div tabIndex={0} role="button" aria-label="Open menu" className="btn btn-ghost btn-square">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </div>
              <ul tabIndex={0} className="menu dropdown-content glass rounded-box z-50 mt-3 w-56 gap-1 p-2" onClick={closeMenu}>
                {nav}
              </ul>
            </div>
          )}
          <span className="font-display neon-text text-lg font-bold whitespace-nowrap sm:text-xl">Event Scheduler</span>
        </div>

        {nav && (
          <nav className="navbar-center hidden md:flex">
            <ul className="menu menu-horizontal gap-1">{nav}</ul>
          </nav>
        )}

        <div className="navbar-end gap-2">{actions}</div>
      </div>
    </header>
  );
}
