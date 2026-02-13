
export interface Memory {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  date: string;
}

export interface LoveLetterResponse {
  poem: string;
  reason: string;
}

export enum AppSection {
  HOME = 'home',
  PROPOSAL = 'proposal'
}
