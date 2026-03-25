import { useEffect, useState, useCallback, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import { resumeApi } from '../api/resumeApi'
import { Resume, defaultResume } from '../types/resume'
import ResumePreview from '../components/ResumePreview'
import TagInput from '../components/TagInput'
import PhotoUpload from '../components/PhotoUpload'
import ColorPicker from '../components/ColorPicker'

type SaveStatus = 'idle' | 'saving' | 'saved' | 'error'

export default function Editor() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [resume, setResume] = useState<Resume>({ ...defaultResume })
  const [loading, setLoading] = useState(true)
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle')
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit')
  const [downloading, setDownloading] = useState(false)
  const previewRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (id) {
      resumeApi.getById(Number(id))
        .then(setResume)
        .finally(() => setLoading(false))
    }
  }, [id])

  const handleSave = useCallback(async () => {
    if (!id) return
    setSaveStatus('saving')
    try {
      const saved = await resumeApi.update(Number(id), resume)
      setResume(saved)
      setSaveStatus('saved')
      setTimeout(() => setSaveStatus('idle'), 2000)
    } catch {
      setSaveStatus('error')
      setTimeout(() => setSaveStatus('idle'), 3000)
    }
  }, [id, resume])

  const handleDownload = useCallback(async () => {
    if (!previewRef.current) return
    setDownloading(true)
    try {
      const canvas = await html2canvas(previewRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
      })
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
      pdf.save(`${resume.name || 'resume'}.pdf`)
    } finally {
      setDownloading(false)
    }
  }, [resume.name])

  const update = (field: keyof Resume) => (value: Resume[keyof Resume]) =>
    setResume(prev => ({ ...prev, [field]: value }))

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  const saveButtonLabel = {
    idle: 'Save',
    saving: 'Saving...',
    saved: 'Saved!',
    error: 'Error — retry',
  }[saveStatus]

  const saveButtonClass = {
    idle: 'btn-primary',
    saving: 'btn-secondary opacity-60 cursor-not-allowed',
    saved: 'px-4 py-2 bg-green-600 text-white rounded-lg font-medium',
    error: 'px-4 py-2 bg-red-500 text-white rounded-lg font-medium',
  }[saveStatus]

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Topbar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
        <div className="max-w-screen-2xl mx-auto px-6 h-16 flex items-center gap-4">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-1.5 text-gray-500 hover:text-gray-900 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span className="text-sm font-medium">Dashboard</span>
          </button>
          <div className="flex-1" />
          {/* Mobile tabs */}
          <div className="flex gap-1 bg-gray-100 p-1 rounded-lg md:hidden">
            <button
              onClick={() => setActiveTab('edit')}
              className={`px-3 py-1 text-sm rounded-md font-medium transition-colors ${activeTab === 'edit' ? 'bg-white shadow text-gray-900' : 'text-gray-500'}`}
            >Edit</button>
            <button
              onClick={() => setActiveTab('preview')}
              className={`px-3 py-1 text-sm rounded-md font-medium transition-colors ${activeTab === 'preview' ? 'bg-white shadow text-gray-900' : 'text-gray-500'}`}
            >Preview</button>
          </div>
          <button
            onClick={handleDownload}
            disabled={downloading}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {downloading ? (
              <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            )}
            {downloading ? 'Generating...' : 'Download PDF'}
          </button>
          <button
            onClick={handleSave}
            disabled={saveStatus === 'saving'}
            className={saveButtonClass}
          >
            {saveStatus === 'saving' && (
              <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2 align-middle" />
            )}
            {saveButtonLabel}
          </button>
        </div>
      </header>

      {/* Body */}
      <div className="flex-1 flex max-w-screen-2xl mx-auto w-full">
        {/* Editor Panel */}
        <div className={`w-full md:w-[420px] flex-shrink-0 bg-white border-r border-gray-200 overflow-y-auto ${activeTab === 'preview' ? 'hidden md:block' : ''}`}>
          <div className="p-6 space-y-6">
            <h2 className="text-lg font-semibold text-gray-800">Edit Resume</h2>

            {/* Photo */}
            <PhotoUpload
              photoUrl={resume.photoUrl}
              onUpload={url => setResume(prev => ({ ...prev, photoUrl: url }))}
            />

            {/* Personal Info */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Personal Info</h3>
              <div>
                <label className="label">Full Name</label>
                <input
                  className="input-field"
                  value={resume.name}
                  onChange={e => update('name')(e.target.value)}
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="label">Job Title</label>
                <input
                  className="input-field"
                  value={resume.title}
                  onChange={e => update('title')(e.target.value)}
                  placeholder="Senior Software Engineer"
                />
              </div>
              <div>
                <label className="label">Email</label>
                <input
                  className="input-field"
                  type="email"
                  value={resume.email}
                  onChange={e => update('email')(e.target.value)}
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="label">Phone</label>
                <input
                  className="input-field"
                  value={resume.phone}
                  onChange={e => update('phone')(e.target.value)}
                  placeholder="+1 (555) 000-0000"
                />
              </div>
              <div>
                <label className="label">Location</label>
                <input
                  className="input-field"
                  value={resume.location}
                  onChange={e => update('location')(e.target.value)}
                  placeholder="New York, NY"
                />
              </div>
            </div>

            {/* Summary */}
            <div>
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Professional Summary</h3>
              <textarea
                className="input-field resize-none"
                rows={5}
                value={resume.summary}
                onChange={e => update('summary')(e.target.value)}
                placeholder="Write a brief description of your professional background, key achievements, and career goals..."
              />
            </div>

            {/* Skills */}
            <div>
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Skills</h3>
              <TagInput
                label=""
                tags={resume.skills}
                onChange={tags => setResume(prev => ({ ...prev, skills: tags }))}
                placeholder="e.g. JavaScript, React, Python..."
              />
            </div>

            {/* Hobbies */}
            <div>
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Hobbies</h3>
              <TagInput
                label=""
                tags={resume.hobbies}
                onChange={tags => setResume(prev => ({ ...prev, hobbies: tags }))}
                placeholder="e.g. Photography, Hiking..."
              />
            </div>

            {/* Color Identity */}
            <div>
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Color Identity</h3>
              <ColorPicker
                color={resume.colorIdentity}
                onChange={c => setResume(prev => ({ ...prev, colorIdentity: c }))}
              />
            </div>

            <div className="pt-2 pb-6">
              <button onClick={handleSave} disabled={saveStatus === 'saving'} className={`w-full ${saveButtonClass}`}>
                {saveButtonLabel}
              </button>
            </div>
          </div>
        </div>

        {/* Preview Panel */}
        <div className={`flex-1 overflow-auto p-6 md:p-10 ${activeTab === 'edit' ? 'hidden md:block' : ''}`}>
          <div className="max-w-3xl mx-auto">
            <p className="text-xs text-gray-400 text-center mb-4 uppercase tracking-widest">Live Preview</p>
            <ResumePreview ref={previewRef} resume={resume} />
          </div>
        </div>
      </div>
    </div>
  )
}
