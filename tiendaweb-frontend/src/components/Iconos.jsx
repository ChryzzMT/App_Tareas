function Dibujo({ children, clase }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={clase || 'h-5 w-5'}
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export function IconoCheck({ clase }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      fill="none"
      className={clase || 'block h-full w-full'}
      aria-hidden="true"
    >
      <path
        d="M8 17.2 13.2 22.2 24 10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function IconoMenu({ clase }) {
  return (
    <Dibujo clase={clase}>
      <path d="M4 6h16" />
      <path d="M4 12h16" />
      <path d="M4 18h16" />
    </Dibujo>
  )
}

export function IconoCerrar({ clase }) {
  return (
    <Dibujo clase={clase}>
      <path d="M6 6l12 12" />
      <path d="M18 6L6 18" />
    </Dibujo>
  )
}

export function IconoEditar() {
  return (
    <Dibujo>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4 11.5-11.5z" />
    </Dibujo>
  )
}

export function IconoEliminar() {
  return (
    <Dibujo>
      <path d="M4 7h16" />
      <path d="M9 7V5h6v2" />
      <path d="M8 7l1 13h6l1-13" />
    </Dibujo>
  )
}

export function IconoSubtareas() {
  return (
    <Dibujo>
      <path d="M8 6h12" />
      <path d="M8 12h12" />
      <path d="M8 18h12" />
      <path d="M4 6h.01" />
      <path d="M4 12h.01" />
      <path d="M4 18h.01" />
    </Dibujo>
  )
}

export function IconoListo() {
  return (
    <Dibujo>
      <path d="M5 12l5 5L20 7" />
    </Dibujo>
  )
}

export function IconoDeshacer() {
  return (
    <Dibujo>
      <path d="M9 14L4 9l5-5" />
      <path d="M4 9h10a6 6 0 0 1 0 12h-2" />
    </Dibujo>
  )
}
