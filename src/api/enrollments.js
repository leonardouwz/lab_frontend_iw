import apiClient from './client.js'

/**
 * Obtiene la constancia de matrícula de un estudiante por su CUI.
 * Endpoint: GET /enrollment-certificate/?cui={cui}  (ReadOnly, sin autenticación)
 *
 * @param {string|number} cui - Código Único de Identificación del estudiante.
 * @returns {Promise<{ count: number, results: Array }>}
 */
export async function getEnrollmentCertificate(cui) {
  const { data } = await apiClient.get('/enrollment-certificate/', {
    params: { cui },
  })
  return {
    count: data?.count ?? 0,
    results: Array.isArray(data?.results) ? data.results : [],
  }
}
