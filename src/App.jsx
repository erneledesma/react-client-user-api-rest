import React, { useEffect, useState } from 'react'
import UserForm from './components/UserForm.jsx'
import UsersTable from './components/UsersTable.jsx'
import { getUsers, createUser, deleteUser } from './api.js'

export default function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deletingId, setDeletingId] = useState(null)

  useEffect(() => {
    (async () => {
      try {
        const data = await getUsers()
        setUsers(data)
      } catch (err) {
        setError('No pude cargar usuarios. ¿El API está corriendo en :3000?')
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  const handleCreate = async (payload) => {
    const created = await createUser(payload)
    setUsers(prev => [...prev, created])
    return created
  }

  const handleDelete = async (id) => {
    try {
      setDeletingId(id)
      await deleteUser(id)
      setUsers(prev => prev.filter(u => u.id !== id))
    } catch (err) {
      alert('Error al eliminar: ' + (err.message || 'desconocido'))
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="container">
      <div className="header">
        <h1 className="h1">Gestión de Usuarios <span className="badge">React + Node</span></h1>
      </div>

      <div className="grid">
        <UserForm onCreate={handleCreate} />
        <div>
          {loading ? (
            <div className="card">Cargando...</div>
          ) : error ? (
            <div className="card alert error">{error}</div>
          ) : (
            <UsersTable users={users} onDelete={handleDelete} deletingId={deletingId} />
          )}
        </div>
      </div>
    </div>
  )
}
