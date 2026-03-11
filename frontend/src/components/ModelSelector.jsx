import React from 'react'
import { ChevronDown, Cpu } from 'lucide-react'

export default function ModelSelector({ models, selected, onChange }) {
  return (
    <div className="flex items-center gap-2">
      <Cpu size={14} className="text-[var(--clr-muted)]" />

      <div className="relative">
        <select
          value={selected}
          onChange={e => onChange(e.target.value)}
          className="
            appearance-none bg-[var(--clr-card-alt)] text-[var(--clr-text)]
            text-xs font-mono pl-3 pr-7 py-1.5 rounded-lg
            border border-transparent cursor-pointer
            hover:border-[var(--clr-green)] focus:border-[var(--clr-green)] focus:outline-none
            transition-colors
          "
        >
          {models.map(model => (
            <option key={model} value={model}>{model}</option>
          ))}
        </select>

        <ChevronDown
          size={12}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--clr-muted)] pointer-events-none"
        />
      </div>
    </div>
  )
}
