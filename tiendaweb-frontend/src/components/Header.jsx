import { IconoCheck } from './Iconos'

function Header({ user, onIrAMaterias }) {
  const saludo = user
    ? 'Hola, ' + user.nombre + '. Organiza tus entregas académicas.'
    : 'Organiza materias, entregas y prioridades.'

  const claseCheck = 'h-8 w-8 md:h-11 md:w-11 shrink-0 overflow-hidden rounded-lg md:rounded-xl bg-proton text-white'
  let marca

  // Sin sesión el check es solo el logo: Materias no se puede abrir.
  if (user) {
    marca = (
      <button
        type="button"
        aria-label="Ir a materias"
        onClick={onIrAMaterias}
        className={claseCheck + ' cursor-pointer p-0'}
      >
        <IconoCheck />
      </button>
    )
  } else {
    marca = (
      <div className={claseCheck} aria-hidden="true">
        <IconoCheck />
      </div>
    )
  }

  return (
    <header className="bg-panel border-b border-line">
      <div className="max-w-5xl mx-auto px-6 py-2 md:py-6 flex items-center gap-3 md:gap-4">
        {marca}

        <div className="min-w-0">
          <div className="flex items-baseline gap-2 min-w-0 md:block">
            <h1 className="truncate text-base font-bold text-white md:text-3xl">
              Priorizador de tareas
            </h1>

            {user && (
              <p className="shrink-0 text-xs text-gray-400 md:hidden">
                Hola, {user.nombre}
              </p>
            )}
          </div>

          <p className="hidden md:block text-gray-400 mt-1">
            {saludo}
          </p>
        </div>
      </div>
    </header>
  )
}

export default Header
