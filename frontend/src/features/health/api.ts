import { apiGet } from '../../shared/api/client.ts'
import type { HealthResponse } from './types.ts'

export function getHealth(): Promise<HealthResponse> {
  return apiGet<HealthResponse>('/health')
}
