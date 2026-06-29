export interface ProjectIdea {
  id: string;
  title: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced" | string;
  techStack: string[];
  duration: string;
}

export interface GuideSection {
  title: string;
  content: string;
  icon: string;
}

export interface ProjectGuide {
  title: string;
  sections: GuideSection[];
}

export interface VivaQuestion {
  question: string;
  answer: string;
}

export interface Slide {
  slideNo: number;
  title: string;
  points: string[];
}

export interface CollegeDocs {
  abstract: string;
  synopsis: string;
  proposal: string;
  ieeeReport: string;
  vivaQuestions: VivaQuestion[];
  pptOutline: Slide[];
  resumeSnippet: string;
  demoScript: string;
}

export interface CodeFile {
  path: string;
  language: string;
  content: string;
}

export interface UIColor {
  hex: string;
  name: string;
}

export interface UIPage {
  name: string;
  purpose: string;
  elements: string[];
  designTip: string;
}

export interface UIPlan {
  colorPalette: UIColor[];
  pages: UIPage[];
  navigationFlow: string;
  layoutStyle: string;
}

export interface RoadmapItem {
  day: string;
  phase: string;
  tasks: string[];
  deliverables: string;
  completed?: boolean;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: string;
}

export interface SavedProject {
  id: string;
  idea: ProjectIdea;
  savedAt: string;
  guide?: ProjectGuide;
  docs?: CollegeDocs;
  codeFiles?: CodeFile[];
  uiPlan?: UIPlan;
  roadmap?: RoadmapItem[];
  chatHistory?: ChatMessage[];
  lastSelectedFramework?: string;
}
