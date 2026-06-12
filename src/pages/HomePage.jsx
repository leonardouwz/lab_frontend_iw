import SearchForm from '../components/SearchForm.jsx'
import styles from './HomePage.module.css'

export default function HomePage() {
  return (
    <div className={styles.hero}>
      <div className={styles.card}>
        <h1 className={styles.title}>Constancia de Matrícula</h1>
        <p className={styles.subtitle}>
          Consulta los cursos matriculados de un estudiante ingresando su CUI.
          La información se obtiene en tiempo real desde el API REST de SisAcad.
        </p>
        <SearchForm />
      </div>
      <ul className={styles.features}>
        <li>
          <strong>Datos en vivo</strong>
          <span>Consumo directo del backend desplegado.</span>
        </li>
        <li>
          <strong>Vista dinámica</strong>
          <span>Cada CUI genera su propia constancia.</span>
        </li>
        <li>
          <strong>Solo lectura</strong>
          <span>Operación GET, sin necesidad de autenticación.</span>
        </li>
      </ul>
    </div>
  )
}
