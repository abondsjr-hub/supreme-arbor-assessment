import type { TreeData, TreeEntry } from '../types/assessment'

interface Props {
  data: TreeData
  onChange: (data: Partial<TreeData>) => void
}

const emptyTree = (num: number): TreeEntry => ({
  treeNumber: num,
  species: '',
  heightDbh: '',
  location: '',
  workRequested: '',
})

export default function Section3_TreeData({ data, onChange }: Props) {
  const addTree = () => {
    const next = data.trees.length + 1
    onChange({ trees: [...data.trees, emptyTree(next)] })
  }

  const removeTree = (idx: number) => {
    const updated = data.trees
      .filter((_, i) => i !== idx)
      .map((t, i) => ({ ...t, treeNumber: i + 1 }))
    onChange({ trees: updated })
  }

  const updateTree = (idx: number, field: keyof TreeEntry, value: string) => {
    const updated = data.trees.map((t, i) =>
      i === idx ? { ...t, [field]: value } : t
    )
    onChange({ trees: updated })
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Section 3: Tree Data</h2>
        <p className="text-sm text-gray-500 mt-1">Add one row per tree. At least 1 tree required.</p>
      </div>

      <div className="space-y-4">
        {data.trees.map((tree, idx) => (
          <div key={idx} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
            <div className="flex items-center justify-between mb-3">
              <span className="font-semibold text-green-700 text-sm">Tree #{tree.treeNumber}</span>
              {data.trees.length > 1 && (
                <button
                  onClick={() => removeTree(idx)}
                  className="text-red-500 hover:text-red-700 text-sm font-medium"
                >
                  Remove
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Species (if known)</label>
                <input
                  type="text"
                  value={tree.species}
                  onChange={e => updateTree(idx, 'species', e.target.value)}
                  placeholder="e.g. Oak, Maple"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Approx Height / DBH</label>
                <input
                  type="text"
                  value={tree.heightDbh}
                  onChange={e => updateTree(idx, 'heightDbh', e.target.value)}
                  placeholder="e.g. 45 ft / 18 in DBH"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Location on Property</label>
                <input
                  type="text"
                  value={tree.location}
                  onChange={e => updateTree(idx, 'location', e.target.value)}
                  placeholder="e.g. Northeast corner, near deck"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Work Requested</label>
                <input
                  type="text"
                  value={tree.workRequested}
                  onChange={e => updateTree(idx, 'workRequested', e.target.value)}
                  placeholder="e.g. Remove, full takedown"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={addTree}
        className="w-full py-3 border-2 border-dashed border-green-400 rounded-lg text-green-700 font-medium hover:border-green-600 hover:bg-green-50 transition-colors"
      >
        + Add Tree
      </button>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">General Notes</label>
        <textarea
          value={data.treeNotesGeneral}
          onChange={e => onChange({ treeNotesGeneral: e.target.value })}
          placeholder="Aggregate observations across all trees..."
          rows={3}
          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
        />
      </div>
    </div>
  )
}
