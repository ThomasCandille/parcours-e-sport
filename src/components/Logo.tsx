/** Logo Parcours E-sport (prend la couleur du texte). */
export function Logo({ size = 24 }: { size?: number }) {
  return (
    <svg className="logo" width={size} height={size} viewBox="0 0 164 163" fill="currentColor" aria-hidden>
      <path d="M76.29 58.21L18.08 0L0 18.08L58.21 76.29L15.4 119.1L40.36 144.06L80.22 104.2L76.28 58.21H76.29Z" />
      <path d="M87.2 104.17L145.41 162.38L163.49 144.3L105.28 86.0901L148.09 43.2801L123.13 18.3201L83.27 58.1801L87.21 104.17H87.2Z" />
    </svg>
  )
}
