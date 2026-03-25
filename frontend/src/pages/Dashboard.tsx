import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { resumeApi } from '../api/resumeApi'
import { Resume, defaultResume } from '../types/resume'

function ResumeCard({ resume, onDelete }: { resume: Resume; onDelete: (id: number) => void }) {
  const navigate = useNavigate()
  const color = resume.colorIdentity || '#3B82F6'

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
      {/* Color bar */}
      <div className="h-2" style={{ backgroundColor: color }} />
      <div className="p-5">
        <div className="flex items-start gap-4">
          {/* Avatar */}
          <div
            className="w-14 h-14 rounded-full overflow-hidden flex-shrink-0 flex items-center justify-center border-2"
            style={{ borderColor: color, backgroundColor: `${color}20` }}
          >
            {resume.photoUrl ? (
              <img src={resume.photoUrl} alt={resume.name} className="w-full h-full object-cover" />
            ) : (
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 truncate">{resume.name || 'Unnamed Resume'}</h3>
            <p className="text-sm text-gray-500 truncate">{resume.title || 'No title'}</p>
            {resume.skills.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2">
                {resume.skills.slice(0, 3).map((s, i) => (
                  <span key={i} className="px-2 py-0.5 text-xs rounded-full font-medium"
                    style={{ backgroundColor: `${color}20`, color }}>
                    {s}
                  </span>
                ))}
                {resume.skills.length > 3 && (
                  <span className="text-xs text-gray-400">+{resume.skills.length - 3} more</span>
                )}
              </div>
            )}
          </div>
        </div>
        <div className="flex gap-2 mt-4">
          <button
            onClick={() => navigate(`/resume/${resume.id}`)}
            className="flex-1 py-1.5 text-sm font-medium rounded-lg border transition-colors"
            style={{ borderColor: color, color }}
          >
            Edit
          </button>
          <button
            onClick={() => resume.id && onDelete(resume.id)}
            className="px-3 py-1.5 text-sm font-medium text-red-500 rounded-lg border border-red-200 hover:bg-red-50 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Dashboard() {
  const [resumes, setResumes] = useState<Resume[]>([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    resumeApi.getAll()
      .then(setResumes)
      .finally(() => setLoading(false))
  }, [])

  const handleCreate = async () => {
    const newResume = await resumeApi.create({ ...defaultResume, name: 'New Resume' })
    navigate(`/resume/${newResume.id}`)
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this resume?')) return
    await resumeApi.delete(id)
    setResumes(prev => prev.filter(r => r.id !== id))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold text-gray-900">Resume Builder</h1>
          </div>
          <button onClick={handleCreate} className="btn-primary flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Resume
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-6xl mx-auto px-6 py-10">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : resumes.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-6">
              <svg className="w-10 h-10 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">No resumes yet</h2>
            <p className="text-gray-500 mb-6">Create your first resume and start building your career profile.</p>
            <button onClick={handleCreate} className="btn-primary">Create my first resume</button>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-700">
                {resumes.length} resume{resumes.length !== 1 ? 's' : ''}
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {resumes.map(resume => (
                <ResumeCard key={resume.id} resume={resume} onDelete={handleDelete} />
              ))}
              {/* Create new card */}
              <button
                onClick={handleCreate}
                className="bg-white rounded-xl border-2 border-dashed border-gray-300 hover:border-blue-400 hover:bg-blue-50 transition-colors flex flex-col items-center justify-center gap-2 py-10 text-gray-400 hover:text-blue-500"
              >
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                </svg>
                <span className="text-sm font-medium">New Resume</span>
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  )
}
