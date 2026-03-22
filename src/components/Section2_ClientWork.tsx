import type { ClientRequestedWork } from '../types/assessment'
import { WORK_SERVICES } from '../types/assessment'

interface Props {
  data: ClientRequestedWork
  onChange: (data: Partial<ClientRequestedWork>) => void
}

export default function Section2_ClientWork({ data, onChange }: Props) {
  const toggleService = (service: string) => {
    const next = data.services.includes(service)
      ? data.services.filter(s => s !== service)
      : [...data.services, service]
    onChange({ services: next })
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Section 2: Client Requested Work</h2>
        <p className="text-sm text-gray-500 mt-1">Select all services requested. Record client's exact words in notes.</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Services Requested</label>
        <div className="grid grid-cols-2 gap-2">
          {WORK_SERVICES.map(service => (
            <label key={service} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
              <input
                type="checkbox"
                checked={data.services.includes(service)}
                onChange={() => toggleService(service)}
                className="w-4 h-4 text-green-600 rounded"
              />
              <span className="text-sm text-gray-800">{service}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Client Notes <span className="text-gray-400">(verbatim client statement)</span>
        </label>
        <textarea
          value={data.notes}
          onChange={e => onChange({ notes: e.target.value })}
          placeholder="Record exactly what the client said about the work they want done..."
          rows={5}
          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
        />
      </div>
    </div>
  )
}
