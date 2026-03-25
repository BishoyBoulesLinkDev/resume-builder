import axios from 'axios'
import { Resume } from '../types/resume'

const API_BASE = '/api'

export const resumeApi = {
  getAll: () => axios.get<Resume[]>(`${API_BASE}/resumes`).then(r => r.data),

  getById: (id: number) => axios.get<Resume>(`${API_BASE}/resumes/${id}`).then(r => r.data),

  create: (resume: Resume) =>
    axios.post<Resume>(`${API_BASE}/resumes`, resume).then(r => r.data),

  update: (id: number, resume: Resume) =>
    axios.put<Resume>(`${API_BASE}/resumes/${id}`, resume).then(r => r.data),

  delete: (id: number) => axios.delete(`${API_BASE}/resumes/${id}`),

  uploadPhoto: (file: File) => {
    const formData = new FormData()
    formData.append('file', file)
    return axios.post<{ url: string }>(`${API_BASE}/upload`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }).then(r => r.data.url)
  },
}
