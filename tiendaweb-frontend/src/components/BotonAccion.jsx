// En el celular solo se ve el ícono. Desde md se ve el mismo texto de antes.
function BotonAccion({ etiqueta, icono, onClick, clase }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={etiqueta}
      title={etiqueta}
      className={'inline-flex items-center justify-center rounded-lg transition p-2.5 md:px-4 md:py-2 ' + clase}
    >
      <span className="md:hidden">
        {icono}
      </span>

      <span className="hidden md:inline">
        {etiqueta}
      </span>
    </button>
  )
}

export default BotonAccion
