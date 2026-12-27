import pb from '@/lib/pocketbase/client'
import type { MedicalService, ServiceType } from '@/types'

export async function listServices(filterType?: ServiceType): Promise<MedicalService[]> {
  const options: { sort: string; filter?: string } = {
    sort: 'name',
  }
  if (filterType) {
    options.filter = `type = "${filterType}"`
  }
  const records = await pb.collection('services').getFullList(options)
  return records.map((record) => ({
    id: record.id,
    name: record.name,
    description: record.description,
    type: record.type as ServiceType,
    duration: record.duration,
    preparation: record.preparation || '',
    created: record.created,
    updated: record.updated,
  }))
}

export async function getServiceById(id: string): Promise<MedicalService> {
  const record = await pb.collection('services').getOne(id)
  return {
    id: record.id,
    name: record.name,
    description: record.description,
    type: record.type as ServiceType,
    duration: record.duration,
    preparation: record.preparation || '',
    created: record.created,
    updated: record.updated,
  }
}
