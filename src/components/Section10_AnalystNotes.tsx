import type { AnalystNotes } from '../types/assessment'
import { FORBIDDEN_KEYWORDS } from '../types/assessment'

interface Props {
  data: AnalystNotes
  onChange: (data: Partial<AnalystNotes>) => void
}

function detectForbiddenKeywords(text: string): string[] {
  const lower = text.toLowerCase()
  return FORBIDDEN_KEYWORDS.filter(kw => lower.includes(kw.toLowerCase()))
}

export default function Section10_AnalystNotes({ data, onChange }: Props) {
  const handleChange = (text: string) => {
    const flagged = detectForbiddenKeywords(text)
    onChange({ text, flaggedKeywords: flagged })
  }

  const hasFlags = data.flaggedKeywords.length > 0

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Section 10: Analyst Notes</h2>
        <p className="text-sm text-gray-500 mt-1">
          Factual observations only. No pricing, costs, or warranty language permitted.
        </p>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
        <p className="text-xs text-blue-700 font-medium">Compliant examples:</p>
        <p className="text-xs text-blue-600 mt-1 italic">"Tree leans 15° southeast. Visible root collar damage. Deadwood in upper canopy."</p>
      </div>

      <div>
        <textarea
          value={data.text}
          onChange={e => handleChange(e.target.value)}
          placeholder="Document factual field observations here..."
          rows={10}
          className={`w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 resize-none ${
            hasFlags
              ? 'border-red-400 focus:ring-red-400 bg-red-50'
              : 'border-gray-300 focus:ring-green-500'
          }`}
        />
      </div>

      {hasFlags && (
        <div className="bg-red-50 border border-red-400 rounded-lg p-3">
          <p className="text-sm font-semibold text-red-700">
            ⚠️ Analyst Notes cannot include pricing or warranty language. Please revise.
          </p>
          <p className="text-xs text-red-600 mt-1">
            Flagged: {data.flaggedKeywords.map(k => `"${k}"`).join(', ')}
          </p>
        </div>
      )}

      <p className="text-xs text-gray-400">{data.text.length} characters</p>
    </div>
  )
}
