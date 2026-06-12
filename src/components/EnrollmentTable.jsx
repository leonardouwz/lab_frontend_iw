import styles from './EnrollmentTable.module.css'

export default function EnrollmentTable({ enrollments = [] }) {
  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>#</th>
            <th>Código</th>
            <th>Curso</th>
            <th>Cr.</th>
            <th>Año / Semestre</th>
            <th>Grupo</th>
            <th>Lab.</th>
            <th>Docente</th>
          </tr>
        </thead>
        <tbody>
          {enrollments.map((item, index) => {
            const course = item.workload?.course ?? {}
            const teacher = item.workload?.teacher ?? {}
            return (
              <tr key={item.id ?? index}>
                <td data-label="#">{index + 1}</td>
                <td data-label="Código">{course.code || '—'}</td>
                <td data-label="Curso">
                  <span className={styles.courseName}>{course.name || '—'}</span>
                  {course.acronym && (
                    <span className={styles.badge}>{course.acronym}</span>
                  )}
                </td>
                <td data-label="Créditos">{formatCredits(course.credits)}</td>
                <td data-label="Año / Semestre">
                  {[course.year_display, course.semester_display]
                    .filter(Boolean)
                    .join(' · ') || '—'}
                </td>
                <td data-label="Grupo">{item.workload?.group || '—'}</td>
                <td data-label="Laboratorio">{item.workload?.laboratory || '—'}</td>
                <td data-label="Docente">{teacher.full_name || '—'}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

function formatCredits(credits) {
  if (credits == null) return '—'
  const n = Number(credits)
  return Number.isFinite(n) ? n.toString() : String(credits)
}
