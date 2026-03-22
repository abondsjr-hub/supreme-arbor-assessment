import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { v4 as uuidv4 } from 'uuid'
import type { PhotoEntry } from '../types/assessment'
import { PHOTO_TYPES } from '../types/assessment'
import { supabase } from '../lib/supabase'
import imageCompression from 'browser-image-compression'

interface Props {
  photos: PhotoEntry[]
  assessmentId: string
  onAdd: (photo: PhotoEntry) => void
  onRemove: (photoId: string) => void
  onUpdate: (photoId: string, updates: Partial<PhotoEntry>) => void
}

export default function Section9_Photos({ photos, assessmentId, onAdd, onRemove, onUpdate }: Props) {
  const [selectedType, setSelectedType] = useState<string>(PHOTO_TYPES[0])
  const [uploading, setUploading] = useState(false)

  const uploadPhoto = async (file: File) => {
    setUploading(true)
    const photoId = uuidv4()
    const localPreview = URL.createObjectURL(file)

    // Add placeholder immediately
    const placeholder: PhotoEntry = {
      photoId,
      type: selectedType,
      treeReference: null,
      supabaseUrl: '',
      annotation: '',
      uploadedAt: new Date().toISOString(),
      fileName: file.name,
      localPreview,
      uploading: true,
    }
    onAdd(placeholder)

    try {
      const compressed = await imageCompression(file, { maxSizeMB: 2, maxWidthOrHeight: 2400 })
      const ext = file.name.split('.').pop() ?? 'jpg'
      const path = `${assessmentId}/${selectedType.replace(/\s+/g, '_').toLowerCase()}_${photoId}.${ext}`

      const { error } = await supabase.storage
        .from('supreme-arbor-photos')
        .upload(path, compressed, { contentType: compressed.type })

      if (error) throw error

      const { data: urlData } = supabase.storage
        .from('supreme-arbor-photos')
        .getPublicUrl(path)

      onUpdate(photoId, { supabaseUrl: urlData.publicUrl, uploading: false })
    } catch (err) {
      console.error('Upload failed', err)
      onUpdate(photoId, { uploading: false, supabaseUrl: localPreview })
    } finally {
      setUploading(false)
    }
  }

  const onDrop = useCallback((files: File[]) => {
    files.forEach(f => uploadPhoto(f))
  }, [selectedType, assessmentId])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    multiple: true,
  })

  const photosByType = PHOTO_TYPES.reduce((acc, type) => {
    acc[type] = photos.filter(p => p.type === type)
    return acc
  }, {} as Record<string, PhotoEntry[]>)

  const missingTypes = PHOTO_TYPES.filter(t => photosByType[t].length === 0)

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Section 9: Photos</h2>
        <p className="text-sm text-gray-500 mt-1">At least 1 photo required per type (6 types total).</p>
      </div>

      {missingTypes.length > 0 && (
        <div className="bg-amber-50 border border-amber-300 rounded-lg p-3">
          <p className="text-sm font-medium text-amber-800">Missing photo types:</p>
          <ul className="mt-1 space-y-0.5">
            {missingTypes.map(t => (
              <li key={t} className="text-sm text-amber-700">• {t}</li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Select Photo Type</label>
        <select
          value={selectedType}
          onChange={e => setSelectedType(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
        >
          {PHOTO_TYPES.map(t => (
            <option key={t} value={t}>{t} ({photosByType[t].length} uploaded)</option>
          ))}
        </select>
      </div>

      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
          isDragActive ? 'border-green-500 bg-green-50' : 'border-gray-300 hover:border-green-400 hover:bg-gray-50'
        } ${uploading ? 'opacity-50 pointer-events-none' : ''}`}
      >
        <input {...getInputProps()} />
        <div className="text-4xl mb-2">📷</div>
        <p className="text-sm font-medium text-gray-700">
          {isDragActive ? 'Drop photos here' : 'Tap to select photos or drag & drop'}
        </p>
        <p className="text-xs text-gray-400 mt-1">Adding to: <strong>{selectedType}</strong></p>
      </div>

      {/* Photo gallery by type */}
      <div className="space-y-4">
        {PHOTO_TYPES.map(type => {
          const typePhotos = photosByType[type]
          if (typePhotos.length === 0) return null
          return (
            <div key={type}>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm font-medium text-gray-700">{type}</span>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">{typePhotos.length}</span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {typePhotos.map(photo => (
                  <div key={photo.photoId} className="relative group">
                    <img
                      src={photo.localPreview || photo.supabaseUrl}
                      alt={type}
                      className="w-full h-24 object-cover rounded-lg border border-gray-200"
                    />
                    {photo.uploading && (
                      <div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center">
                        <span className="text-white text-xs">Uploading...</span>
                      </div>
                    )}
                    <button
                      onClick={() => onRemove(photo.photoId)}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      ×
                    </button>
                    <input
                      type="text"
                      value={photo.annotation}
                      onChange={e => onUpdate(photo.photoId, { annotation: e.target.value })}
                      placeholder="Caption..."
                      className="w-full mt-1 border border-gray-200 rounded px-1.5 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-green-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
