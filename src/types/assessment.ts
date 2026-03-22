export interface PropertyInfo {
  jobId: string
  clientName: string
  address: string
  date: string
  analystName: string
}

export interface ClientRequestedWork {
  services: string[]
  notes: string
}

export interface TreeEntry {
  treeNumber: number
  species: string
  heightDbh: string
  location: string
  workRequested: string
}

export interface TreeData {
  trees: TreeEntry[]
  treeNotesGeneral: string
}

export interface SiteAccess {
  drivewayAccess: boolean | null
  rearAccess: boolean | null
  gatePresent: boolean | null
  gateWidth: string
  fenceRemovalRequired: boolean | null
  slope: string
  truckPosition: string
  notes: string
}

export interface TurfProtection {
  selected: boolean
  recoveryNotes: string
}

export interface OtherProtection {
  selected: boolean
  customDescription: string
}

export interface Cleanup {
  options: string[]
  surfaceProtection: {
    turfProtection: TurfProtection
    drivewayProtection: boolean
    otherProtection: OtherProtection
  }
  notes: string
}

export interface StumpEntry {
  stumpId: number
  treeReference: string
  diameter: string
  surfaceRootsVisible: boolean | null
  closeToStructure: boolean | null
  notes: string
}

export interface StumpData {
  stumps: StumpEntry[]
}

export interface Utilities {
  publicUtilities: {
    meter: boolean
    pedestal: boolean
    overheadLine: boolean
  }
  groundDisturbanceRequired: boolean | null
  privateUtilities: {
    irrigationHeads: boolean
    septicLid: boolean
    drainField: boolean
    propaneTank: boolean
    landscapeLighting: boolean
  }
  escalationRequired: boolean
  escalationExplanation: string
}

export interface MaterialRiskFlags {
  flags: string[]
  other: {
    selected: boolean
    description: string
  }
  notes: string
}

export interface PhotoEntry {
  photoId: string
  type: string
  treeReference: number | null
  supabaseUrl: string
  annotation: string
  uploadedAt: string
  fileName: string
  localPreview?: string  // for display before upload
  uploading?: boolean
}

export interface AnalystNotes {
  text: string
  flaggedKeywords: string[]
}

export interface SignatureData {
  clientName: string
  signatureDataUrl: string
  date: string
  timestamp: string
  supabaseUrl: string
}

export interface AnalystSignature {
  analystName: string
  signatureDataUrl: string
  date: string
  timestamp: string
  supabaseUrl: string
}

export interface Signatures {
  clientAcknowledgement: SignatureData
  analystCertification: AnalystSignature
}

export interface AssessmentFormData {
  propertyInfo: PropertyInfo
  clientRequestedWork: ClientRequestedWork
  treeData: TreeData
  siteAccess: SiteAccess
  cleanup: Cleanup
  stumpData: StumpData
  utilities: Utilities
  materialRiskFlags: MaterialRiskFlags
  photos: PhotoEntry[]
  analystNotes: AnalystNotes
  signatures: Signatures
}

export const PHOTO_TYPES = [
  'Full tree view',
  'Close trunk view',
  'Access path',
  'Structure proximity',
  'Ground surface',
  'Utility indicators',
] as const

export type PhotoType = typeof PHOTO_TYPES[number]

export const FORBIDDEN_KEYWORDS = ['price', 'cost', 'guarantee', 'warranty', 'we will', 'we can']

export const CLEANUP_OPTIONS = ['Haul All Debris', 'Leave Logs', 'Leave Chips', 'Stack Firewood']
export const WORK_SERVICES = ['Removal', 'Pruning', 'Stump Grinding', 'Multiple Services']
export const RISK_FLAGS = [
  'Crane likely',
  'Severe lean toward structure',
  'Limited drop zone',
  'Restricted access',
  'Unknown underground risk',
]
