import { BotonMenu, MenuMovil } from './NavMenu'

function FilaTitulo({ titulo, menu, chico, children }) {
  const claseTitulo = chico
    ? 'text-xl font-bold text-white min-w-0'
    : 'text-2xl font-bold text-white min-w-0'

  return (
    <div className="w-full md:w-auto min-w-0">
      <div className="flex items-center justify-between gap-3">
        <h2 className={claseTitulo + ' flex-1'}>
          {titulo}
        </h2>

        <BotonMenu menu={menu} />
      </div>

      {children}

      <MenuMovil menu={menu} />
    </div>
  )
}

export default FilaTitulo
