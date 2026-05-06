import React from 'react'

export default function UserCard({ user }) {
  const name = user.name ? `${user.name.first} ${user.name.last}` : 'Unknown'
  const email = user.email || ''
  const city = user.location?.city || ''
  const img = user.picture?.medium || user.picture?.thumbnail || ''

  return (
    <article className="user-card">
      <img className="avatar" src={img} alt={name} />
      <div className="user-info">
        <div className="user-name">{name}</div>
        <div className="user-meta">{city}</div>
        <div className="user-email">{email}</div>
      </div>
    </article>
  )
}
