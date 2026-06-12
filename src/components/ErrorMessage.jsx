import styles from './ErrorMessage.module.css'

export default function ErrorMessage({ title = 'Ocurrió un error', detail, onRetry }) {
  return (
    <div className={styles.box} role="alert">
      <span className={styles.icon}>!</span>
      <div className={styles.content}>
        <strong>{title}</strong>
        {detail && <p>{detail}</p>}
        {onRetry && (
          <button type="button" className={styles.retry} onClick={onRetry}>
            Reintentar
          </button>
        )}
      </div>
    </div>
  )
}
