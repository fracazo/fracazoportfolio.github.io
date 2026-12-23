import { Fragment, type ReactNode } from "react";
import { Enter } from "./enter";
import { PageTransition } from "./page-transition";
import { PhoneTabBar } from "./phone-tab-bar";
import { ThemeToggle } from "./theme-toggle";

/**
 * Sidebar-free, menu-free chrome: a single centred content column, with
 * the theme toggle floating in the corner on the home page and a floating
 * way back on every other page (on phones, a Home/Work tab bar instead). Used by the landing page, where the
 * hero is the first thing on the page and navigation lives in the work rows
 * and the footer, and by the reading pages (writing, about, case studies),
 * which carry their own back pill, and by the utility pages (404,
 * experiments, style guide).
 */
export function PlainShell({
  children,
  wide = false,
  back,
  themeToggle = false,
  className = "",
  still = false,
}: {
  children: ReactNode;
  /** The page's floating way back (BackToSite), on wide screens. Every
      page but home has one; phones get the tab bar instead. */
  back?: ReactNode;
  /** Light/dark control. Home only: one place to set it, kept everywhere. */
  themeToggle?: boolean;
  /* Drops the 1200px cap so a child can bleed to the pane edge. Only for
     pages whose sections each carry their own max width (the landing page). */
  wide?: boolean;
  /** Lets a page set its own colours (the landing page does). */
  className?: string;
  /** Leaves the page change to study-travel.tsx. */
  still?: boolean;
}) {
  const Transition = still ? Fragment : PageTransition;
  return (
    <>
      <Enter />
      <Transition>
        <div className={`relative min-h-dvh ${className}`}>
          {themeToggle && (
            <div className="fixed top-4 end-4 z-50">
              <ThemeToggle side="bottom" className="glass glass-interactive" />
            </div>
          )}
          {back}

          <main
            id="content"
            className={`mx-auto grid w-full gap-16 px-6 pb-18 [&>*]:min-w-0 ${
              wide ? "" : "max-w-[1200px]"
            } ${
              // Room for the back pill above the page, so the first heading
              // lands where the home H1 does (below the avatar's slot).
              back ? "pt-24 max-md:pt-0" : ""
            } max-md:pb-28`}
          >
            {children}
          </main>
        </div>
      </Transition>
      {/* Outside the page transition: the tab bar stays put while the page
        beneath it changes. */}
      <PhoneTabBar />
    </>
  );
}
