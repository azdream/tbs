
export interface GroundingChunk {
  web?: {
    // FIX: Made uri and title optional to match the type from @google/genai SDK.
    uri?: string;
    title?: string;
  };
}

export interface GroundingMetadata {
  groundingChunks?: GroundingChunk[];
}

export interface AnalysisResult {
  summary: string;
}

export interface SearchResult {
  answer: string;
  sources: GroundingChunk[];
}

export interface SampleVideo {
  id: number;
  title: string;
  thumbnailUrl: string;
  videoUrl: string;
}

export interface YouTubeVideo {
  id: string;
  title: string;
  thumbnailUrl: string;
  videoUrl: string;
  type: 'video' | 'short';
}
