import { useState } from 'react'
import { HexColorPicker } from 'react-colorful'

interface ColorPickerProps {
  color: string
  onChange: (color: string) => void
}

const PRESET_COLORS = [
  '#3B82F6', '#8B5CF6', '#EC4899', '#EF4444',
  '#F97316', '#EAB308', '#22C55E', '#14B8A6',
  '#06B6D4', '#6366F1', '#1E293B', '#334155',
]

export default function ColorPicker({ color, onChange }: ColorPickerProps) {
  const [open, setOpen] = useState(false)

  return (
    <div>
      <label className="label">Color Identity</label>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="w-10 h-10 rounded-lg border-2 border-gray-300 shadow-sm hover:scale-105 transition-transform"
          style={{ backgroundColor: color }}
          title="Pick color"
        />
        <div className="flex flex-wrap gap-1.5">
          {PRESET_COLORS.map(c => (
            <button
              key={c}
              type="button"
              onClick={() => { onChange(c); setOpen(false) }}
              className={`w-6 h-6 rounded-full transition-transform hover:scale-110 ${color === c ? 'ring-2 ring-offset-1 ring-gray-500 scale-110' : ''}`}
              style={{ backgroundColor: c }}
              title={c}
            />
          ))}
        </div>
        <span className="text-sm text-gray-500 font-mono">{color}</span>
      </div>

      {open && (
        <div className="mt-3 relative z-10">
          <HexColorPicker color={color} onChange={onChange} />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="mt-2 text-sm text-gray-500 hover:text-gray-700"
          >
            Close
          </button>
        </div>
      )}
    </div>
  )
}
