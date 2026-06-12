import styles from './StudentHeader.module.css'

export default function StudentHeader({ student }) {
  if (!student) return null
  return (
    <section className={styles.card}>
      <div className={styles.avatar} aria-hidden="true">
        {getInitials(student.full_name)}
      </div>
      <dl className={styles.data}>
        <div>
          <dt>Estudiante</dt>
          <dd className={styles.name}>{student.full_name || '—'}</dd>
        </div>
        <div>
          <dt>CUI</dt>
          <dd>{student.cui ?? '—'}</dd>
        </div>
        <div>
          <dt>Correo</dt>
          <dd>{student.email || '—'}</dd>
        </div>
      </dl>
    </section>
  )
}

function getInitials(name = '') {
  const parts = name.replace(',', '').trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '?'
  const first = parts[0][0]
  const last = parts.length > 1 ? parts[parts.length - 1][0] : ''
  return (first + last).toUpperCase()
}
