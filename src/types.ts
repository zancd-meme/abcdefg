export interface AceAnalysisResult {
  originalDescription: string;
  enhancedDescription: string;
  examples: {
    positive: string;
    negative: string;
  };
}
