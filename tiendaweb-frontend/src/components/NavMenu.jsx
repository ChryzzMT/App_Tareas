import { useState } from 'react'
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

function nombreSeccion(vista, user) {
  if (!user) {
    if (vista === 'registro') {
      return 'Crear cuenta'
    }

    return 'Ingresar'
  }

  if (estaActivo(vista, 'materias')) {
    return 'Materias'
  }

  if (vista === 'calendario') {
    return 'Calendario'
  }

  if (vista === 'matriz') {
    return 'Matriz'
  }

  return 'Tareas'
}

function claseEnlace(activo) {
  const base = 'w-full md:w-auto px-4 py-2 rounded-lg text-left'

  if (activo) {
    return base + ' bg-proton text-white'
  }

  return base + ' text-gray-300 hover:text-white hover:bg-white/5'
}

function NavMenu({ vista, user, onNavigate, onLogout }) {
  const [abierto, setAbierto] = useState(false)

  function navegar(destino) {
    setAbierto(false)
    onNavigate(destino)
  }

  function salir() {
    setAbierto(false)
    onLogout()
  }

  let clasePanel = 'hidden md:flex md:flex-row md:flex-wrap md:items-center gap-2'

  if (abierto) {
    clasePanel = 'flex flex-col gap-2 mt-3 border-t border-line pt-3 md:mt-0 md:flex-row md:flex-wrap md:items-center md:border-0 md:pt-0'
  }

  return (
    <nav className="bg-ink border-b border-line">
      <div className="max-w-5xl mx-auto px-6 py-3">
        <div className="flex items-center justify-between gap-3 md:hidden">
          <p className="text-sm text-gray-300">
            <span className="text-gray-500">Sección: </span>
            <span className="font-medium text-white">{nombreSeccion(vista, user)}</span>
          </p>

          <button
            type="button"
            aria-expanded={abierto}
            aria-controls="menu-principal"
            aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setAbierto(!abierto)}
            className="border border-proton text-proton-light p-2 rounded-lg"
          >
            {abierto
              ? <IconoCerrar clase="h-6 w-6" />
              : <IconoMenu clase="h-6 w-6" />}
          </button>
        </div>

        <div id="menu-principal" className={clasePanel}>
          {!user && (
            <>
              <button
                type="button"
                onClick={() => navegar('login')}
                className={claseEnlace(vista === 'login')}
              >
                Ingresar
              </button>

              <button
                type="button"
                onClick={() => navegar('registro')}
                className={claseEnlace(vista === 'registro')}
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
              onClick={() => navegar(enlace.id)}
              className={claseEnlace(estaActivo(vista, enlace.id))}
            >
              {enlace.texto}
            </button>
          ))}

          {user && (
            <button
              type="button"
              onClick={salir}
              className="w-full md:w-auto md:ml-auto border border-line text-gray-200 px-4 py-2 rounded-lg text-left hover:bg-white/5 transition"
            >
              Cerrar sesión
            </button>
          )}
        </div>
      </div>
    </nav>
  )
}

export default NavMenu
