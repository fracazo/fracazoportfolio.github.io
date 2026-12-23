/**
 * The password for case studies that ask for one (listed in study-lock.tsx).
 *
 * This is a polite gate, not encryption: the site is static files on GitHub
 * Pages, so the check runs in the visitor's browser. It keeps a locked study
 * out of the page's HTML and out of search results, and loads its content
 * only after the password is right, but someone set on reading it could
 * still find the files. Fine for work that is "available on request".
 *
 * One password opens every locked study, and stays remembered in that
 * browser until the password changes.
 */

/**
 * SHA-256 of the password, so the password itself never sits in the code.
 * To change it, run:  node tools/hash-study-password.mjs "new password"
 * and paste the printed hash here. Changing it locks everyone out again.
 */
export const studyPasswordHash =
  "03a3254f3170852016c20d85b0589dc66a2896184d17bd941068064af07f8ae6";

/** Salt mixed into the hash, so a lookup table of common passwords is no use. */
export const studyPasswordSalt = "fracazo-study:";
