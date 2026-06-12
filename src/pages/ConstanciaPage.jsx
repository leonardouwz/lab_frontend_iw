import { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getEnrollmentCertificate } from '../api/enrollments.js'
import StudentHeader from '../components/StudentHeader.jsx'
import EnrollmentTable from '../components/EnrollmentTable.jsx'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import EmptyState from '../components/EmptyState.jsx'
import styles from './ConstanciaPage.module.css'

const STATUS = {
  LOADING: 'loading',
  ERROR: 'error',
  EMPTY: 'empty',
  SUCCESS: 'success',
}

export default function ConstanciaPage() {
  const { cui } = useParams()
  const [status, setStatus] = useState(STATUS.LOADING)
  const [data, setData] = useState({ count: 0, results: [] })
  const [errorDetail, setErrorDetail] = useState('')

  const fetchData = useCallback(async () => {
    setStatus(STATUS.LOADING)
    setErrorDetail('')
    try {
      const result = await getEnrollmentCertificate(cui)
      setData(result)
      setStatus(result.results.length > 0 ? STATUS.SUCCESS : STATUS.EMPTY)
    } catch (err) {
      setErrorDetail(
        err?.response
          ? `El servidor respondió con estado ${err.response.status}.`
          : 'No se pudo conectar con el API. Revisa tu conexión e inténtalo de nuevo.',
      )
      setStatus(STATUS.ERROR)
    }
  }, [cui])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  if (status === STATUS.LOADING) {
    return <Loader message={`Consultando matrícula del CUI ${cui}…`} />
  }

  if (status === STATUS.ERROR) {
    return (
      <ErrorMessage
        title="No se pudo cargar la constancia"
        detail={errorDetail}
        onRetry={fetchData}
      />
    )
  }

  if (status === STATUS.EMPTY) {
    return <EmptyState cui={cui} />
  }

  const student = data.results[0]?.student

  return (
    <article className={styles.constancia}>
      <div className={styles.toolbar}>
        <Link to="/" className={styles.back}>
          ← Nueva búsqueda
        </Link>
        <button
          type="button"
          className={styles.print}
          onClick={() => window.print()}
        >
          Imprimir / PDF
        </button>
      </div>

      <header className={styles.docHeader}>
        <h1>Constancia de Matrícula</h1>
        <p>Semestre académico vigente · SisAcad</p>
      </header>

      <StudentHeader student={student} />

      <h2 className={styles.sectionTitle}>
        Cursos matriculados
        <span className={styles.count}>{data.count}</span>
      </h2>
      <EnrollmentTable enrollments={data.results} />

      <footer className={styles.docFooter}>
        <p>
          Se deja constancia que el estudiante registra <strong>{data.count}</strong>{' '}
          {data.count === 1 ? 'matrícula' : 'matrículas'} activa(s).
        </p>
        <p className={styles.emitted}>
          Emitido el {new Date().toLocaleDateString('es-PE', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>
      </footer>
    </article>
  )
}
