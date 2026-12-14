import { wordmarkPath, wordmarkRule, wordmarkViewBox } from './wordmark-paths'

/**
 * The 62 Lower wordmark, drawn inline in the current text colour so it
 * follows the theme. Decorative: the link around it carries the name.
 */
export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox={wordmarkViewBox}
      className={className}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d={wordmarkPath} />
      <rect {...wordmarkRule} />
    </svg>
  )
}
