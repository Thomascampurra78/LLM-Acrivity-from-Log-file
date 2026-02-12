
export interface FtpCredentials {
  domain: string;
  user: string;
  pass: string;
}

export interface AgentStat {
  agent: string;
  hits: number;
  percentage: number;
  color: string;
  category: 'Research' | 'Commercial' | 'Search' | 'Aggregator';
}

export interface DailyTrend {
  date: string;
  gpt: number;
  claude: number;
  others: number;
}

export interface AnalysisReport {
  totalBotRequests: number;
  detectedLlmFamilies: number;
  bandwidthConsumed: string;
  topAgents: AgentStat[];
  dailyTrends: DailyTrend[];
  topResources: { path: string; hits: number }[];
}

export enum AppState {
  IDLE = 'IDLE',
  CONNECTING = 'CONNECTING',
  FETCHING = 'FETCHING',
  ANALYZING = 'ANALYZING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
