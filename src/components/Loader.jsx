import styles from './Loader.module.css'

export default function Loader({ message = 'Cargando…' }) {
  return (
    <div className={styles.wrapper} role="status" aria-live="polite">
      <span className={styles.spinner} />
      <p>{message}</p>
    </div>
  )
}
