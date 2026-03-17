export type FilterType = 'all' | 'completed' | 'pending';

export interface PhotoResult {
  uri: string;
  fileName?: string;
  width?: number;
  height?: number;
  size?: number;
}
