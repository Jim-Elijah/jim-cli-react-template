import { get } from './request';

/** Example API — replace with real endpoints */
export interface HealthInfo {
  status: string;
  env: string;
}

export function fetchHealth() {
  return get<HealthInfo>('/health');
}
