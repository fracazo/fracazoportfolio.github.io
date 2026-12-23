import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import s from "./home.module.css";

/** The bar across the top of the home and work pages. */
export function TopBar({ onWork = false }: { onWork?: boolean }) {
  return (
    <header className={s.top}>
      <Link href="/">Alex Fracazo</Link>
      <nav aria-label="Main" className={s.nav}>
        <Link
          href="/work"
          className={s.navLink}
          aria-current={onWork ? "page" : undefined}
        >
          Work
        </Link>
        <a className={s.navLink} href="https://github.com/fracazo">
          GitHub
        </a>
        <div className={s.toggle}>
          <ThemeToggle side="bottom" className="" />
        </div>
      </nav>
    </header>
  );
}
