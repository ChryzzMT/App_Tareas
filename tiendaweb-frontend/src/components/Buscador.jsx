function Buscador({ valor, onChange, placeholder }) {
  function cambio(event) {
    onChange(event.target.value)
  }

  return (
    <label className="block mb-6">
      <span className="block text-sm font-medium text-gray-300 mb-2">
        Buscar
      </span>

      <input
        type="search"
        value={valor}
        onChange={cambio}
        placeholder={placeholder}
        className="w-full px-4 py-3 border border-line rounded-lg bg-ink text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-proton"
      />
    </label>
  )
}

export default Buscador
