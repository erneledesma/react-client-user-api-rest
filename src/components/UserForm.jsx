import React, { useState } from 'react'

export default function UserForm({ onCreate }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [ok, setOk] = useState('')

  const reset = () => {
    setName('')
    setEmail('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(''); setOk('')

    if (!name.trim() || !email.trim()) {
      setError('Completá nombre y email.')
      return
    }

    try {
      setSubmitting(true)
      const user = await onCreate({ name: name.trim(), email: email.trim() })
      setOk(`Usuario creado: ${user.name}`)
      reset()
    } catch (err) {
      setError(err.message || 'Error al crear usuario')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="card">
      <h2 style={{marginTop:0}}>Nuevo usuario</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ display:'grid', gap:12 }}>
          <div>
            <label htmlFor="name">Nombre</label>
            <input id="name" value={name} onChange={e=>setName(e.target.value)} placeholder="Ernesto Ledesma" />
          </div>
          <div>
            <label htmlFor="email">Email</label>
            <input id="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="ernesto@example.com" />
          </div>
          <div className="row">
            <button className="btn primary" disabled={submitting} type="submit">
              {submitting ? 'Guardando...' : 'Guardar usuario'}
            </button>
            <button className="btn" type="button" onClick={reset} disabled={submitting}>
              Limpiar
            </button>
          </div>
          {ok && <div className="alert success">{ok}</div>}
          {error && <div className="alert error">{error}</div>}
        </div>
      </form>
    </div>
  )
}
