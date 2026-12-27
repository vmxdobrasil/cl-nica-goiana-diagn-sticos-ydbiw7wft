export type ServiceType = 'consulta' | 'exame'

export interface MedicalService {
  id: string
  name: string
  description: string
  type: ServiceType
  duration: string
  preparation?: string
  created?: string
  updated?: string
}

export type AppointmentStatus = 'solicitado' | 'cancelado'

export interface Appointment {
  id: string
  patient: string
  service: string
  date: string
  time: string
  status: AppointmentStatus
  notes?: string
  created?: string
  updated?: string
  expand?: {
    service?: MedicalService
    patient?: {
      id: string
      name?: string
      email?: string
    }
  }
}

export interface UserProfile {
  id: string
  email: string
  name?: string
  avatar?: string
}
