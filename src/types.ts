// Доменная модель офиса. Контракт, который реализуют движки рендера и звука.

export type RoomId =
  | 'DirectorOffice'
  | 'OpenSpace'
  | 'MeetingRoom'
  | 'Kitchen'
  | 'ServerRoom'

export type EmployeeGender = 'male' | 'female'

export type EmployeeState =
  | 'Idle'
  | 'WalkTo'
  | 'Sit'
  | 'Work'
  | 'PhoneRing'
  | 'PickUp'
  | 'Talk'
  | 'HangUp'

export type SoundSourceKind = 'procedural' | 'file'

export interface SoundProfile {
  id: string
  /** 'procedural' — синтез Web Audio; 'file' — подключаемый аудиофайл */
  source: SoundSourceKind
  /** путь к аудиофайлу, когда source === 'file' */
  asset?: string
  /** параметры процедурного синтеза */
  params?: Record<string, unknown>
}

export interface Employee {
  id: string
  name: string
  gender: EmployeeGender
  roomId: RoomId
  state: EmployeeState
}

export interface OfficeObject {
  id: string
  kind: string
  x: number
  y: number
  soundProfile: SoundProfile
}

export interface Room {
  id: RoomId
  name: string
  width: number
  height: number
  objects: OfficeObject[]
  employees: Employee[]
}

export interface Office {
  rooms: Room[]
  employees: Employee[]
}