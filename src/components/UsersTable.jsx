import React from 'react'

export default function UsersTable({ users, onDelete, deletingId }) {
  return (
    <div className="card">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h2 style={{marginTop:0}}>Usuarios</h2>
        <span className="badge">{users.length} total</span>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th style={{width:60}}>ID</th>
            <th>Nombre</th>
            <th>Email</th>
            <th style={{width:170}}>Creado</th>
            <th style={{width:120}}></th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="5" style={{padding:'16px 8px', color:'#9ca3af'}}>No hay usuarios cargados.</td>
            </tr>
          ) : users.map(u => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{new Date(u.createdAt).toLocaleString()}</td>
              <td>
                <button
                  className="btn danger"
                  onClick={() => onDelete(u.id)}
                  disabled={deletingId === u.id}
                  title="Eliminar"
                >
                  {deletingId === u.id ? 'Eliminando...' : 'Eliminar'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
