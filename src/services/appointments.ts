import pb from '@/lib/pocketbase/client'
import type { Appointment, AppointmentStatus } from '@/types'

export interface CreateAppointmentInput {
  serviceId: string
  date: string
  time: string
  notes?: string
}

export async function listMyAppointments(): Promise<Appointment[]> {
  if (!pb.authStore.isValid || !pb.authStore.record) {
    return []
  }
  const userId = pb.authStore.record.id
  const records = await pb.collection('appointments').getFullList({
    filter: `patient = "${userId}"`,
    sort: '-date,-time,-created',
    expand: 'service,patient',
  })

  return records.map((record) => {
    const s = record.expand?.service
    return {
      id: record.id,
      patient: record.patient,
      service: record.service,
      date: record.date,
      time: record.time,
      status: record.status as AppointmentStatus,
      notes: record.notes || '',
      created: record.created,
      updated: record.updated,
      expand: s
        ? {
            service: {
              id: s.id,
              name: s.name,
              description: s.description,
              type: s.type,
              duration: s.duration,
              preparation: s.preparation || '',
            },
          }
        : undefined,
    }
  })
}

export async function createAppointment(input: CreateAppointmentInput): Promise<Appointment> {
  if (!pb.authStore.isValid || !pb.authStore.record) {
    throw new Error('Você precisa estar autenticado para solicitar um agendamento.')
  }
  const userId = pb.authStore.record.id

  const record = await pb.collection('appointments').create(
    {
      patient: userId,
      service: input.serviceId,
      date: input.date,
      time: input.time,
      status: 'solicitado',
      notes: input.notes || '',
    },
    {
      expand: 'service',
    },
  )

  const s = record.expand?.service
  return {
    id: record.id,
    patient: record.patient,
    service: record.service,
    date: record.date,
    time: record.time,
    status: record.status as AppointmentStatus,
    notes: record.notes || '',
    created: record.created,
    updated: record.updated,
    expand: s
      ? {
          service: {
            id: s.id,
            name: s.name,
            description: s.description,
            type: s.type,
            duration: s.duration,
            preparation: s.preparation || '',
          },
        }
      : undefined,
  }
}

export async function cancelAppointment(appointmentId: string): Promise<Appointment> {
  if (!pb.authStore.isValid || !pb.authStore.record) {
    throw new Error('Você precisa estar autenticado para cancelar um agendamento.')
  }

  const record = await pb.collection('appointments').update(
    appointmentId,
    {
      status: 'cancelado',
    },
    {
      expand: 'service',
    },
  )

  const s = record.expand?.service
  return {
    id: record.id,
    patient: record.patient,
    service: record.service,
    date: record.date,
    time: record.time,
    status: record.status as AppointmentStatus,
    notes: record.notes || '',
    created: record.created,
    updated: record.updated,
    expand: s
      ? {
          service: {
            id: s.id,
            name: s.name,
            description: s.description,
            type: s.type,
            duration: s.duration,
            preparation: s.preparation || '',
          },
        }
      : undefined,
  }
}
