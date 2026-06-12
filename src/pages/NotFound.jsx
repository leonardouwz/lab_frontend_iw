import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
      <h1 style={{ fontSize: '3rem', margin: 0, color: '#1e3a8a' }}>404</h1>
      <p style={{ color: '#6b7280' }}>La página que buscas no existe.</p>
      <Link
        to="/"
        style={{
          display: 'inline-block',
          marginTop: '1rem',
          padding: '0.6rem 1.2rem',
          background: '#1d4ed8',
          color: '#fff',
          borderRadius: '8px',
        }}
      >
        Ir al inicio
      </Link>
    </div>
  )
}
