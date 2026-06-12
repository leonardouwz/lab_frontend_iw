import { Link } from 'react-router-dom'
import styles from './Header.module.css'

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand}>
          <span className={styles.logo}>SA</span>
          <span className={styles.titles}>
            <strong>SisAcad</strong>
            <small>Constancia de Matrícula</small>
          </span>
        </Link>
        <nav className={styles.nav}>
          <Link to="/">Inicio</Link>
        </nav>
      </div>
    </header>
  )
}
