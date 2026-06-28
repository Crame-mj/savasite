export interface Character {
  id: string;
  name: string;
  koreanName: string;
  role: string;
  avatarUrl: string;
  quote: string;
  department: string;
  gpa: string;
  reputation: 'Excellent' | 'Controversial' | 'Influential' | 'Enigmatic';
  personality: string;
  secret: string;
  unlockedSecret: boolean;
  color: string;
  dialogueAnswers: {
    [key: string]: {
      response: string;
      trustDelta?: number;
    };
  };
  physicalInfo: string;
  sensitiveInfo: string;
  secretInfo: string;
  ageAndGrade: string;
  mbti: string;
  firstMessage?: string;
}

export interface Gossip {
  id: string;
  content: string;
  timestamp: string;
  views: number;
  likes: number;
  isHot: boolean;
  author: string;
}

export interface TeaserMessage {
  sender: 'player' | 'aiden' | 'chloe' | 'marcus' | 'system';
  text: string;
}
