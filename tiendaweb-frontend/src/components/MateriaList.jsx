import { useEffect, useState } from 'react'
import { apiEnviar, apiGet, comoLista, mensajeDeError } from '../data/api'
import Alert from './Alert'
import Buscador from './Buscador'
import EmptyState from './EmptyState'
import MateriaCard from './MateriaCard'

function filtrarMaterias(materias, busqueda) {
  const texto = busqueda.trim().toLowerCase()

  if (texto === '') {
    return materias
  }

  return materias.filter((materia) => {
    const nombre = (materia.nombreMateria || '').toLowerCase()
    const prioridad = String(materia.prioridadMateria ?? '')

    return nombre.includes(texto) || prioridad.includes(texto)
  })
}

function MateriaList({ user, aviso, onLimpiarAviso, onCreate, onEdit }) {
  const [materias, setMaterias] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [mensajeOk, setMensajeOk] = useState('')
  const [recarga, setRecarga] = useState(0)
  const [busqueda, setBusqueda] = useState('')

  useEffect(() => {
    let activo = true

    async function cargar() {
      setCargando(true)
      setError('')

      try {
        await apiEnviar('/GestionMaterias/SetUsuario?userid=' + user.idUsuario, 'PUT', {})
        const lista = await apiGet('/GestionMaterias/lista-materias')

        if (!activo) {
          return
        }

        setMaterias(comoLista(lista))
      } catch (err) {
        if (activo) {
          setError(mensajeDeError(err))
        }
      } finally {
        if (activo) {
          setCargando(false)
        }
      }
    }

    cargar()

    return () => {
      activo = false
    }
  }, [user.idUsuario, recarga])

  const materiasVisibles = filtrarMaterias(materias, busqueda)

  async function eliminar(materia) {
    if (!materia.nombreMateria) {
      setError('Esta materia no tiene nombre. El servidor la identifica por el nombre y no se puede borrar.')
      return
    }

    setError('')
    setMensajeOk('')

    try {
      await apiEnviar(
        '/GestionMaterias/eliminar-materia/' + encodeURIComponent(materia.nombreMateria),
        'DELETE',
        {}
      )
      setMensajeOk('La materia "' + materia.nombreMateria + '" se eliminó.')
      setRecarga(recarga + 1)
    } catch (err) {
      setError(mensajeDeError(err))
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">
            Materias
          </h2>
          <p className="text-gray-400 mt-1">
            La prioridad va de 1 (baja) a 10 (alta) y se usa en la matriz.
          </p>
        </div>

        <button
          type="button"
          onClick={onCreate}
          className="bg-proton text-white px-5 py-3 rounded-lg hover:bg-proton-dark transition"
        >
          Nueva materia
        </button>
      </div>

      <Buscador
        valor={busqueda}
        onChange={setBusqueda}
        placeholder="Nombre o prioridad"
      />

      {cargando ? <p className="text-proton-light mb-4">Cargando materias...</p> : null}

      <Alert tipo="exito" mensaje={aviso} onCerrar={onLimpiarAviso} />
      <Alert tipo="exito" mensaje={mensajeOk} onCerrar={setMensajeOk} />
      <Alert tipo="error" mensaje={error} onCerrar={setError} />

      {!cargando && !error && materias.length === 0 ? (
        <EmptyState
          titulo="No hay materias registradas"
          texto="Crea una materia para poder asignarla a una tarea."
        />
      ) : null}

      {!cargando && !error && materias.length > 0 && materiasVisibles.length === 0 ? (
        <EmptyState
          titulo="Sin coincidencias"
          texto={'No hay resultados para "' + busqueda.trim() + '".'}
        />
      ) : null}

      {materiasVisibles.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2">
          {materiasVisibles.map((materia) => (
            <MateriaCard
              key={materia.idMateria}
              materia={materia}
              onEdit={() => onEdit(materia)}
              onDelete={eliminar}
            />
          ))}
        </div>
      ) : null}
    </div>
  )
}

export default MateriaList
