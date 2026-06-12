import { Link } from 'react-router-dom'
import styles from './EmptyState.module.css'

export default function EmptyState({ cui }) {
  return (
    <div className={styles.box}>
      <span className={styles.icon}>🔍</span>
      <h2>Sin resultados</h2>
      <p>
        No se encontraron matrículas para el CUI <strong>{cui}</strong>.
        Verifica el código e inténtalo nuevamente.
      </p>
      <Link to="/" className={styles.link}>
        Volver al buscador
      </Link>
    </div>
  )
}
