export interface GenerationMetrics {
  timeToGenerate: number;
  contentLength: number;
  elementsGenerated: number;
}

export interface GeneratedContent {
  content: string;
  template: string;
  parameters: Record<string, string>;
  metrics: GenerationMetrics;
  timestamp: Date;
  formattedContent: React.ReactNode;
}

export interface StudyResource {
  title: string;
  url: string;
  type: 'video' | 'interactive' | 'website' | 'textbook' | 'portal';
  subject: 'physical-science' | 'mathematics' | 'life-science' | 'all';
  description: string;
  featured?: boolean;
  free: boolean;
  southAfrican: boolean;
}

export interface Template {
  name: string;
  description: string;
  icon: any;
  color: string;
  bgColor: string;
  parameters: string[];
}

export interface Subject {
  name: string;
  icon: any;
  color: string;
  topics: Record<number, string[]>;
}

export interface CAPSContent {
  objectives: string[];
  keyTerms: string[];
  formulas?: string[];
  workedExamples?: Array<{
    problem: string;
    solution: string;
  }>;
  realWorldExamples: string[];
  practicalActivities: string[];
  assessment: string[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
  cognitiveLevel: string;
  detailedSolution: string;
  teacherNotes: string;
  commonErrors: string[];
  capsReference: string;
}