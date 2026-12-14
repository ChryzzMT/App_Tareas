import { useEffect, useRef } from 'react'
import { IconoCerrar, IconoMenu } from './Iconos'

const ENLACES = [
  { id: 'tareas', texto: 'Tareas' },
  { id: 'materias', texto: 'Materias' },
  { id: 'calendario', texto: 'Calendario' },
  { id: 'matriz', texto: 'Matriz' }
]

function estaActivo(vista, id) {
  if (id === 'tareas') {
    return vista === 'tareas'
      || vista === 'tarea-form'
      || vista === 'subtareas'
      || vista === 'subtarea-form'
  }

  if (id === 'materias') {
    return vista === 'materias' || vista === 'materia-form'
  }

  return vista === id
}

function claseEnlace(activo, movil) {
  const base = movil
    ? 'w-full px-4 py-2 rounded-lg text-left'
    : 'px-4 py-2 rounded-lg text-left'

  if (activo) {
    return base + ' bg-proton text-white'
  }

  return base + ' text-gray-300 hover:text-white hover:bg-white/5'
}

function Enlaces({ vista, user, onNavigate, onLogout, movil }) {
  const claseSalir = movil
    ? 'w-full border border-line text-gray-200 px-4 py-2 rounded-lg text-left hover:bg-white/5 transition'
    : 'ml-auto border border-line text-gray-200 px-4 py-2 rounded-lg text-left hover:bg-white/5 transition'

  return (
    <>
      {!user && (
        <>
          <button
            type="button"
            onClick={() => onNavigate('login')}
            className={claseEnlace(vista === 'login', movil)}
          >
            Ingresar
          </button>

          <button
            type="button"
            onClick={() => onNavigate('registro')}
            className={claseEnlace(vista === 'registro', movil)}
          >
            Crear cuenta
          </button>
        </>
      )}

      {user && ENLACES.map((enlace) => (
        <button
          key={enlace.id}
          type="button"
          aria-current={estaActivo(vista, enlace.id) ? 'page' : undefined}
          onClick={() => onNavigate(enlace.id)}
          className={claseEnlace(estaActivo(vista, enlace.id), movil)}
        >
          {enlace.texto}
        </button>
      ))}

      {user && (
        <button
          type="button"
          onClick={onLogout}
          className={claseSalir}
        >
          Cerrar sesión
        </button>
      )}
    </>
  )
}

export function BotonMenu({ menu, buttonRef }) {
  return (
    <button
      ref={buttonRef}
      type="button"
      aria-expanded={menu.abierto}
      aria-controls="menu-principal"
      aria-label={menu.abierto ? 'Cerrar menú' : 'Abrir menú'}
      onClick={menu.alternar}
      className="md:hidden shrink-0 border border-proton text-proton-light p-2 rounded-lg"
    >
      {menu.abierto
        ? <IconoCerrar clase="h-6 w-6" />
        : <IconoMenu clase="h-6 w-6" />}
    </button>
  )
}

export function MenuMovil({ menu, buttonRef }) {
  const menuRef = useRef(null)
  const { abierto, cerrar } = menu
  const clase = abierto
    ? 'md:hidden flex flex-col gap-2 mt-3 border-t border-line pt-3'
    : 'hidden'

  useEffect(() => {
    if (!abierto) {
      return undefined
    }

    menuRef.current?.querySelector('button')?.focus()

    function cerrarAlHacerClickFuera(event) {
      if (
        !menuRef.current?.contains(event.target)
        && !buttonRef.current?.contains(event.target)
      ) {
        cerrar()
      }
    }

    function cerrarConEscape(event) {
      if (event.key === 'Escape') {
        cerrar()
        buttonRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', cerrarAlHacerClickFuera)
    document.addEventListener('keydown', cerrarConEscape)

    return () => {
      document.removeEventListener('pointerdown', cerrarAlHacerClickFuera)
      document.removeEventListener('keydown', cerrarConEscape)
    }
  }, [abierto, cerrar, buttonRef])

  return (
    <div id="menu-principal" ref={menuRef} className={clase}>
      <Enlaces
        vista={menu.vista}
        user={menu.user}
        onNavigate={menu.onNavigate}
        onLogout={menu.onLogout}
        movil={true}
      />
    </div>
  )
}

function NavMenu({ vista, user, onNavigate, onLogout }) {
  return (
    <nav className="hidden md:block bg-ink border-b border-line">
      <div className="max-w-5xl mx-auto px-6 py-3 flex flex-wrap items-center gap-2">
        <Enlaces
          vista={vista}
          user={user}
          onNavigate={onNavigate}
          onLogout={onLogout}
          movil={false}
        />
      </div>
    </nav>
  )
}

export default NavMenu
