/** Resolve a public/ asset against Vite's base (the site is served from /portfolio2.0/ on GitHub Pages). */
export function asset(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}
export const RESUME_PATH = 'Sagar_Hathi_Resume_Test_Engineer.pdf'
