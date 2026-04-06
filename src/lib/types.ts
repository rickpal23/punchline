export type Intensity = 'low' | 'medium' | 'high';

export type ModeCategory = 'work' | 'fun';

export interface Mode {
  id: string;
  name: string;
  description: string;
  category: ModeCategory;
  promptSnippet: string;
}

export interface TransformRequest {
  text: string;
  mode: string;
  intensity: Intensity;
}

export interface HistoryEntry {
  id: string;
  originalText: string;
  transformedText: string;
  mode: string;
  modeName: string;
  intensity: Intensity;
  timestamp: number;
}
