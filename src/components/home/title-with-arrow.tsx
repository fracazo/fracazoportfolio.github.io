import { Arrow } from "./arrow";
import s from "./home.module.css";

/**
 * The title of anything that opens a case study, on home and Work alike: the
 * title is the link and its arrow says so. The arrow stays on the same line as
 * the last word.
 */
export function TitleWithArrow({ children }: { children: string }) {
  const cut = children.lastIndexOf(" ") + 1;
  return (
    <>
      {children.slice(0, cut)}
      <span className={s.titleEnd}>
        {children.slice(cut)}
        <Arrow />
      </span>
    </>
  );
}
