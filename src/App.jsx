import { Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import HomePage from './pages/HomePage.jsx'
import ConstanciaPage from './pages/ConstanciaPage.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <div className="app">
      <Header />
      <main className="app__main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/constancia/:cui" element={<ConstanciaPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="app__footer">
        <p>
          SisAcad · Constancia de Matrícula — Práctica Framework Frontend (React).
          Datos consumidos vía API REST.
        </p>
      </footer>
    </div>
  )
}
