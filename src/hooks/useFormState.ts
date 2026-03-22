import { useState, useCallback } from 'react'
import type { AssessmentFormData, PropertyInfo, ClientRequestedWork, TreeData, SiteAccess, Cleanup, StumpData, Utilities, MaterialRiskFlags, PhotoEntry, AnalystNotes, Signatures } from '../types/assessment'
import { v4 as uuidv4 } from 'uuid'

const today = new Date().toISOString().split('T')[0]

export const defaultFormData: AssessmentFormData = {
  propertyInfo: {
    jobId: '',
    clientName: '',
    address: '',
    date: today,
    analystName: '',
  },
  clientRequestedWork: {
    services: [],
    notes: '',
  },
  treeData: {
    trees: [{ treeNumber: 1, species: '', heightDbh: '', location: '', workRequested: '' }],
    treeNotesGeneral: '',
  },
  siteAccess: {
    drivewayAccess: null,
    rearAccess: null,
    gatePresent: null,
    gateWidth: '',
    fenceRemovalRequired: null,
    slope: '',
    truckPosition: '',
    notes: '',
  },
  cleanup: {
    options: [],
    surfaceProtection: {
      turfProtection: { selected: false, recoveryNotes: '' },
      drivewayProtection: false,
      otherProtection: { selected: false, customDescription: '' },
    },
    notes: '',
  },
  stumpData: {
    stumps: [],
  },
  utilities: {
    publicUtilities: { meter: false, pedestal: false, overheadLine: false },
    groundDisturbanceRequired: null,
    privateUtilities: { irrigationHeads: false, septicLid: false, drainField: false, propaneTank: false, landscapeLighting: false },
    escalationRequired: false,
    escalationExplanation: '',
  },
  materialRiskFlags: {
    flags: [],
    other: { selected: false, description: '' },
    notes: '',
  },
  photos: [],
  analystNotes: {
    text: '',
    flaggedKeywords: [],
  },
  signatures: {
    clientAcknowledgement: { clientName: '', signatureDataUrl: '', date: today, timestamp: '', supabaseUrl: '' },
    analystCertification: { analystName: '', signatureDataUrl: '', date: today, timestamp: '', supabaseUrl: '' },
  },
}

export function useFormState() {
  const [formData, setFormData] = useState<AssessmentFormData>(defaultFormData)
  const [currentSection, setCurrentSection] = useState(1)
  const [assessmentId] = useState(() => uuidv4())

  const updateSection = useCallback(<K extends keyof AssessmentFormData>(
    section: K,
    data: Partial<AssessmentFormData[K]>
  ) => {
    setFormData(prev => ({
      ...prev,
      [section]: { ...prev[section], ...(data as object) },
    }))
  }, [])

  const updatePropertyInfo = useCallback((data: Partial<PropertyInfo>) => {
    setFormData(prev => ({ ...prev, propertyInfo: { ...prev.propertyInfo, ...data } }))
  }, [])

  const updateClientWork = useCallback((data: Partial<ClientRequestedWork>) => {
    setFormData(prev => ({ ...prev, clientRequestedWork: { ...prev.clientRequestedWork, ...data } }))
  }, [])

  const updateTreeData = useCallback((data: Partial<TreeData>) => {
    setFormData(prev => ({ ...prev, treeData: { ...prev.treeData, ...data } }))
  }, [])

  const updateSiteAccess = useCallback((data: Partial<SiteAccess>) => {
    setFormData(prev => ({ ...prev, siteAccess: { ...prev.siteAccess, ...data } }))
  }, [])

  const updateCleanup = useCallback((data: Partial<Cleanup>) => {
    setFormData(prev => ({ ...prev, cleanup: { ...prev.cleanup, ...data } }))
  }, [])

  const updateStumpData = useCallback((data: Partial<StumpData>) => {
    setFormData(prev => ({ ...prev, stumpData: { ...prev.stumpData, ...data } }))
  }, [])

  const updateUtilities = useCallback((data: Partial<Utilities>) => {
    setFormData(prev => ({ ...prev, utilities: { ...prev.utilities, ...data } }))
  }, [])

  const updateRiskFlags = useCallback((data: Partial<MaterialRiskFlags>) => {
    setFormData(prev => ({ ...prev, materialRiskFlags: { ...prev.materialRiskFlags, ...data } }))
  }, [])

  const addPhoto = useCallback((photo: PhotoEntry) => {
    setFormData(prev => ({ ...prev, photos: [...prev.photos, photo] }))
  }, [])

  const removePhoto = useCallback((photoId: string) => {
    setFormData(prev => ({ ...prev, photos: prev.photos.filter(p => p.photoId !== photoId) }))
  }, [])

  const updatePhoto = useCallback((photoId: string, updates: Partial<PhotoEntry>) => {
    setFormData(prev => ({
      ...prev,
      photos: prev.photos.map(p => p.photoId === photoId ? { ...p, ...updates } : p),
    }))
  }, [])

  const updateAnalystNotes = useCallback((data: Partial<AnalystNotes>) => {
    setFormData(prev => ({ ...prev, analystNotes: { ...prev.analystNotes, ...data } }))
  }, [])

  const updateSignatures = useCallback((data: Partial<Signatures>) => {
    setFormData(prev => ({ ...prev, signatures: { ...prev.signatures, ...data } }))
  }, [])

  const goToSection = useCallback((n: number) => {
    setCurrentSection(Math.max(1, Math.min(11, n)))
  }, [])

  return {
    formData,
    currentSection,
    assessmentId,
    updateSection,
    updatePropertyInfo,
    updateClientWork,
    updateTreeData,
    updateSiteAccess,
    updateCleanup,
    updateStumpData,
    updateUtilities,
    updateRiskFlags,
    addPhoto,
    removePhoto,
    updatePhoto,
    updateAnalystNotes,
    updateSignatures,
    goToSection,
  }
}
