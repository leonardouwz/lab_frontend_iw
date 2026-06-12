import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './SearchForm.module.css'

const EXAMPLE_CUI = '20250100'

export default function SearchForm() {
  const [cui, setCui] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function handleSubmit(event) {
    event.preventDefault()
    const value = cui.trim()
    if (!value) {
      setError('Ingresa un CUI.')
      return
    }
    if (!/^\d+$/.test(value)) {
      setError('El CUI debe ser numérico.')
      return
    }
    setError('')
    navigate(`/constancia/${value}`)
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <label htmlFor="cui" className={styles.label}>
        Código Único de Identificación (CUI)
      </label>
      <div className={styles.row}>
        <input
          id="cui"
          name="cui"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          placeholder={`Ej. ${EXAMPLE_CUI}`}
          value={cui}
          onChange={(e) => setCui(e.target.value)}
          className={styles.input}
          aria-invalid={Boolean(error)}
        />
        <button type="submit" className={styles.button}>
          Ver constancia
        </button>
      </div>
      {error ? (
        <p className={styles.error}>{error}</p>
      ) : (
        <button
          type="button"
          className={styles.example}
          onClick={() => setCui(EXAMPLE_CUI)}
        >
          Usar CUI de ejemplo: {EXAMPLE_CUI}
        </button>
      )}
    </form>
  )
}
