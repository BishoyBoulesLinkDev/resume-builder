import { forwardRef } from 'react'
import { Resume } from '../types/resume'

interface ResumePreviewProps {
  resume: Resume
}

function hexToRgb(hex: string) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  if (!result) return { r: 59, g: 130, b: 246 }
  return {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16),
  }
}

function getLuminance(hex: string) {
  const { r, g, b } = hexToRgb(hex)
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255
}

const ResumePreview = forwardRef<HTMLDivElement, ResumePreviewProps>(function ResumePreview({ resume }, ref) {
  const color = resume.colorIdentity || '#3B82F6'
  const textOnColor = getLuminance(color) > 0.5 ? '#1a1a1a' : '#ffffff'
  const { r, g, b } = hexToRgb(color)
  const lightBg = `rgba(${r},${g},${b},0.08)`

  return (
    <div ref={ref} className="bg-white shadow-2xl rounded-lg overflow-hidden" style={{ fontFamily: 'Georgia, serif', minHeight: '842px' }}>
      {/* Header */}
      <div className="flex items-center gap-6 p-8" style={{ backgroundColor: color }}>
        {/* Photo */}
        <div
          className="w-28 h-28 rounded-full overflow-hidden border-4 flex-shrink-0 flex items-center justify-center"
          style={{ borderColor: `rgba(255,255,255,0.5)`, backgroundColor: `rgba(255,255,255,0.2)` }}
        >
          {resume.photoUrl ? (
            <img src={resume.photoUrl} alt={resume.name} className="w-full h-full object-cover" />
          ) : (
            <svg className="w-14 h-14" fill="none" viewBox="0 0 24 24" stroke="currentColor"
              style={{ color: textOnColor, opacity: 0.7 }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          )}
        </div>

        {/* Name & Title */}
        <div>
          <h1 className="text-3xl font-bold tracking-wide" style={{ color: textOnColor }}>
            {resume.name || 'Your Name'}
          </h1>
          <p className="text-lg mt-1 font-light tracking-widest uppercase" style={{ color: textOnColor, opacity: 0.85 }}>
            {resume.title || 'Job Title'}
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="flex">
        {/* Left Sidebar */}
        <div className="w-72 flex-shrink-0 p-6 space-y-6" style={{ backgroundColor: lightBg }}>

          {/* Contact */}
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest mb-3 pb-1 border-b"
              style={{ color, borderColor: color }}>
              Contact
            </h2>
            <div className="space-y-2 text-sm text-gray-600">
              {resume.email && (
                <div className="flex items-start gap-2">
                  <svg className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="break-all">{resume.email}</span>
                </div>
              )}
              {resume.phone && (
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 flex-shrink-0" style={{ color }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>{resume.phone}</span>
                </div>
              )}
              {resume.location && (
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 flex-shrink-0" style={{ color }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>{resume.location}</span>
                </div>
              )}
              {!resume.email && !resume.phone && !resume.location && (
                <p className="text-gray-400 italic text-xs">No contact info yet</p>
              )}
            </div>
          </section>

          {/* Skills */}
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest mb-3 pb-1 border-b"
              style={{ color, borderColor: color }}>
              Skills
            </h2>
            {resume.skills.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {resume.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 text-xs font-medium rounded-full"
                    style={{ backgroundColor: color, color: textOnColor }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-gray-400 italic text-xs">No skills added yet</p>
            )}
          </section>

          {/* Hobbies */}
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest mb-3 pb-1 border-b"
              style={{ color, borderColor: color }}>
              Hobbies
            </h2>
            {resume.hobbies.length > 0 ? (
              <ul className="space-y-1">
                {resume.hobbies.map((hobby, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
                    {hobby}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-400 italic text-xs">No hobbies added yet</p>
            )}
          </section>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6 space-y-6">
          {/* Summary */}
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest mb-3 pb-1 border-b"
              style={{ color, borderColor: color }}>
              Professional Summary
            </h2>
            {resume.summary ? (
              <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">{resume.summary}</p>
            ) : (
              <p className="text-gray-400 italic text-xs">No summary added yet</p>
            )}
          </section>
        </div>
      </div>
    </div>
  )
})

export default ResumePreview
