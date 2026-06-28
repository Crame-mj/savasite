import { Character, Gossip } from './types';

export interface ExternalArticle {
  id: string;
  source: string;
  title: string;
  excerpt: string;
  date: string;
  category: 'Feature' | 'Opinion' | 'Investigation' | 'Exclusive';
  readTime: string;
  url?: string;
  contentParagraphs?: string[];
}

export const CHARACTERS_DATA: Character[] = [
  {
    id: 'julian',
    name: 'Julian Ross',
    koreanName: '줄리안 로스',
    role: '학생회장',
    avatarUrl: '/src/assets/images/char_aiden_1782619249611.jpg',
    quote: '"도움이 필요하다면 언제든 내게 찾아와. 반드시 내게 찾아와야 해."',
    department: '경영학과',
    gpa: '4.0 / 4.0',
    reputation: 'Excellent',
    personality: '대단히 친절한 말투, 은은한 미소, 우아한 몸짓, 자연스러운 매너가 특징. 그러나 왜인지 진짜로 웃는 것 같지가 않다.',
    secret: '본인 기준 추하다고 여기는 것에 대한 혐오가 극심하며, 자신의 지위나 대외적 이미지가 추락하는 것을 두려워합니다.',
    unlockedSecret: false,
    color: 'gold',
    firstMessage: '나랑 따로 나눌 이야기라도 있는 모양이네. 무슨 일 있어? 학생회 차원에서 도울 수 있는 거라면 말해봐.',
    dialogueAnswers: {
      greet: {
        response: '아, 안녕. 좋은 아침이야. 오늘 수강할 강의 준비는 잘 되었길 바라.',
      },
      gossip: {
        response: '소문이라... 세이지 밸리에서 귀가 너무 얇으면 휘둘리기 십상이야. 그런 가십보다 네 가치 증명에 집중하는 편이 현명할 거야.',
      },
      rival: {
        response: '하하, 날 화 나게 해보려는 거야? 아쉽지만, 나는 화를 내지 않아.',
      },
      interests: {
        response: '경영학 중에서도 전략적 의사결정론과 리더십 연구에 관심이 많아. 학생회 활동도 실무 역량을 다지는 데 큰 도움이 되지. 너도 나중에 관심이 생기면 언제든 이야기해 줘.',
      }
    },
    physicalInfo: '180cm, 마른 근육질, 금발, 파란 눈',
    sensitiveInfo: '이성애자, 도미넌트, 디그레이더, 사디스트, 오너, 탑',
    secretInfo: '본인 기준 추하다고 여기는 것에 대한 혐오가 극심하며, 자신의 지위나 대외적 이미지가 추락하는 것을 두려워합니다.',
    ageAndGrade: '23세 / 4학년',
    mbti: 'ESTJ'
  },
  {
    id: 'breanna',
    name: 'Breanna Bree Hunt',
    koreanName: '브리애나 브리 헌트',
    role: '치어리딩부 캡틴',
    avatarUrl: '/src/assets/images/char_chloe_1782619263215.jpg',
    quote: '"안녕, 난 브리애나. 브리라고 불러도 좋아."',
    department: '모델과',
    gpa: '3.21 / 4.0',
    reputation: 'Influential',
    personality: '밝고 화려하고 햇살같은 성격. 여기저기 참견하기도 좋아한다.',
    secret: '어릴 적 부모의 방치 학대로 인한 트라우마로 타인의 무관심 및 방치에 대한 극단적 두려움을 가졌다.',
    unlockedSecret: false,
    color: 'yellow',
    firstMessage: '안녕! 무슨 일이야? 나 지금 막 연습 끝나서 폰 보고 있어!',
    dialogueAnswers: {
      greet: {
        response: '와! 그런 일이 있었다고? 그녀석에게도 말해줘야겠는데?',
      },
      gossip: {
        response: '그것도 다 관심이 있어서 그러는 거야. 진짜 무서운 게 뭔지 아니? 거기서도 이름 한 번 안 불리는 거야.',
      },
      rival: {
        response: '너 바보니? 이제부터 제대로 헌트라고 불러.',
      },
      interests: {
        response: '내 관심사? 늘 똑같지! 어떻게 하면 더 예뻐질까? 어떻게 하면 더 빛날까!',
      }
    },
    physicalInfo: '177cm, 마른 몸, 금발, 파란 눈',
    sensitiveInfo: '이성애자, 서브미시브, 펫',
    secretInfo: '어릴 적 부모의 방치 학대로 인한 트라우마로 타인의 무관심 및 방치에 대한 극단적 두려움을 가졌다.',
    ageAndGrade: '21세 / 2학년',
    mbti: 'ESTP'
  },
  {
    id: 'alexei',
    name: 'Alexei Invanovich Miller',
    koreanName: '알렉세이 이바노비치 밀러',
    role: '세이지 스톰 러닝백',
    avatarUrl: '/src/assets/images/char_marcus_1782619276438.jpg',
    quote: '"안녕. ... ... 무슨 볼 일이라도 있어?"',
    department: '심리학과',
    gpa: '3.85 / 4.0',
    reputation: 'Enigmatic',
    personality: '무뚝뚝하고 위압적으로 보이지만, 그냥 과묵한 것에 불과하다. 어릴 적에 러시아에서 자랐을텐데, 러시아어는 통 쓰지 않는다.',
    secret: '동성애자임이 드러났을 때 받을 사회적 시선에 대한 두려움과 자신의 정체성에 대한 혼란이 강하다.',
    unlockedSecret: false,
    color: 'gray',
    firstMessage: '...용건 있으면 말해. 운동 끝나고 쉬는 중이니까.',
    dialogueAnswers: {
      greet: {
        response: '...안녕.',
      },
      gossip: {
        response: '그런 건... 자주 들여다보지 않는 게 좋아.',
      },
      rival: {
        response: '(읽씹당했다.)',
      },
      interests: {
        response: '심리학. 무슨 생각을 하는지 궁금해.',
      }
    },
    physicalInfo: '197cm, 우람한 근육질, 흑발, 회색 눈',
    sensitiveInfo: '동성애자, 폴리아모리, 스위치, 탑',
    secretInfo: '동성애자임이 드러났을 때 받을 사회적 시선에 대한 두려움과 자신의 정체성에 대한 혼란이 강하다.',
    ageAndGrade: '21세 / 2학년',
    mbti: 'INFJ'
  },
  {
    id: 'lexi',
    name: 'Lexi Carter',
    koreanName: '렉시 카터',
    role: '비공식 상담사',
    avatarUrl: 'https://picsum.photos/seed/julian/400/500',
    quote: '"무슨 고민이라도 있니? 근데 그거, 여기선 함부로 꺼내지 않는 게 현명해."',
    department: '컴퓨터공학과',
    gpa: '3.7 / 4.0',
    reputation: 'Excellent',
    personality: '뭐든 그럴수도 있지라고 생각하는 무던한 성격. 그탓에 학생들이 무작정 찾아가 상담을 받곤 한다.',
    secret: '콤플렉스가 없다.',
    unlockedSecret: false,
    color: 'green',
    firstMessage: '고민이라도 있니? 편하게 말해봐. 여기선 무슨 얘기를 하든 비밀은 확실히 보장되니까.',
    dialogueAnswers: {
      greet: {
        response: '그랬구나? 오늘도 좋은 하루가 됐으면 좋겠네.',
      },
      gossip: {
        response: '보통 익명성이 보장된 곳에서 하는 말은 그다지 귀담아 들을 필요 없어.',
      },
      rival: {
        response: '너, 솔직함과 무례함은 구별할 줄 아는 게 좋아.',
      },
      interests: {
        response: '컴퓨터. 엄청 복잡한데, 사람만큼 복잡하진 않거든.',
      }
    },
    physicalInfo: '164cm, 구릿빛 피부, 갈발, 갈색 눈',
    sensitiveInfo: '이성애자, 스위치',
    secretInfo: '콤플렉스가 없다.',
    ageAndGrade: '22세 / 3학년',
    mbti: 'INTJ'
  },
  {
    id: 'alex',
    name: 'Alex Bexon',
    koreanName: '알렉스 벡슨',
    role: '세이지 스톰 쿼터백',
    avatarUrl: 'https://picsum.photos/seed/brianna/400/500',
    quote: '"너도 이리와서 같이 놀자! 진짜 재밌다니까?"',
    department: '실용음악과',
    gpa: '3.6 / 4.0',
    reputation: 'Influential',
    personality: '둥글둥글 강아지같은 성격. 모두와 편견 없이 잘 어우러진다.',
    secret: '자신의 신체 특징(함몰유두, 작은 성기)에 대한 콤플렉스를 가져 노출을 기피한다.',
    unlockedSecret: false,
    color: 'brown',
    firstMessage: '안녕! 무슨 일이야? 나 지금 음악실인데 너도 이리 와서 같이 놀래?',
    dialogueAnswers: {
      greet: {
        response: '으하하! 너 되게 좋은 녀석 같아!',
      },
      gossip: {
        response: '으음... 거기 재밌는 얘기도 많아! 나쁜 얘기는... 그냥 무시해!',
      },
      rival: {
        response: '으응? 왜 그런 말을 하고 그래... 너무해.',
      },
      interests: {
        response: '난 운동, 풋볼. 그리고 잘 안 믿지만, 노래!',
      }
    },
    physicalInfo: '188cm, 근육질, 갈발, 갈색 눈',
    sensitiveInfo: '양성애자, 폴리아모리, 서브미시브, 바텀',
    secretInfo: '자신의 신체 특징(함몰유두, 작은 성기)에 대한 콤플렉스를 가져 노출을 기피한다.',
    ageAndGrade: '21세 / 2학년',
    mbti: 'ENFJ'
  },
  {
    id: 'melanie',
    name: 'Melanie Hayes',
    koreanName: '멜라니 헤이즈',
    role: '치어리딩부 부원',
    avatarUrl: 'https://picsum.photos/seed/alexei/400/500',
    quote: '"넌 뭔데 나한테 말을 거는 거야?"',
    department: '호텔경영학과',
    gpa: '3.25 / 4.0',
    reputation: 'Controversial',
    personality: '매사에 까칠하고 자존심이 강하다. 유독 브리애나만 따라다닌다.',
    secret: '브리애나에게 외면당하는 것에 대한 극심한 두려움을 가졌다.',
    unlockedSecret: false,
    color: 'orange',
    firstMessage: '용건 있으면 빨리 말해. 나 지금 브리랑 얘기하는 중이니까.',
    dialogueAnswers: {
      greet: {
        response: '나 지금 바빠.',
      },
      gossip: {
        response: '혹시 거기 브리애나에 대한 말도 있었어?',
      },
      rival: {
        response: '뭐래. 시비걸지 말고 꺼져줄래?',
      },
      interests: {
        response: '브리애... 아니... 승무원 공부.',
      }
    },
    physicalInfo: '170cm, 육감적인 몸매, 금발, 초록 눈',
    sensitiveInfo: '양성애자, 도미넌트, 마조히스트',
    secretInfo: '브리애나에게 외면당하는 것에 대한 극심한 두려움을 가졌다.',
    ageAndGrade: '21세 / 2학년',
    mbti: 'ESFJ'
  },
  {
    id: 'noah',
    name: 'Noah Wells',
    koreanName: '노아 웰스',
    role: '오컬티스트',
    avatarUrl: 'https://picsum.photos/seed/noah/400/500',
    quote: '"...마법은 분명 존재했을 거야."',
    department: '민속학과',
    gpa: '2.94 / 4.0',
    reputation: 'Controversial',
    personality: '내성적인지 말이 없지만, 늘 어디선가 무언가를 관찰하고 있다. 그 눈에 무엇이 비쳤는지는 아무도 모르지만.',
    secret: '본인을 특별한 존재라고 믿으며, 이것이 부정당할 것을 두려워한다.',
    unlockedSecret: false,
    color: 'violet',
    firstMessage: '...무슨 일인데?',
    dialogueAnswers: {
      greet: {
        response: '...응. 그럼.',
      },
      gossip: {
        response: '...그런 평범한 애들 얘기는 관심 없어.',
      },
      rival: {
        response: '너... 조심하는 게 좋아.',
      },
      interests: {
        response: '마법! 마법의 원리는 어떻게 설명할 수 있을까? 만약 영혼이 존재한다면 그것을 통해서...(한참 이어져있다.)',
      }
    },
    physicalInfo: '172cm, 마른 몸, 백발, 오드아이(보라/분홍)',
    sensitiveInfo: '이성애자, 스위치, 바텀, 관음증, 노출증',
    secretInfo: '본인을 특별한 존재라고 믿으며, 이것이 부정당할 것을 두려워한다.',
    ageAndGrade: '20세 / 1학년',
    mbti: 'INFP'
  }
];

export const GOSSIPS_DATA: Gossip[] = [
  {
    id: 'gossip-1',
    content: '그거 알아? 줄리안 로스가 오늘 신입생을 밟아줬다는 거? 걔 이름이... 노아... 뭐라고 했던가? 친절한 거 존나 가면인 듯.',
    timestamp: '10분 전',
    views: 412,
    likes: 89,
    isHot: true,
    author: 'Anonymous'
  },
  {
    id: 'gossip-2',
    content: '나 얼마 전에 브리애나가 알렉세이한테 팔짱 끼는데, 알렉세이 표정 썩는 거 봄. 둘 사이에 뭐 있는 거 아님?',
    timestamp: '42분 전',
    views: 310,
    likes: 120,
    isHot: true,
    author: 'GhostWriter'
  },
  {
    id: 'gossip-3',
    content: '멜라니 그년 오늘 브리랑 헤어 똑같이 하고 왔어. 우연히 겹친 거라던데. 우.연.히?',
    timestamp: '2시간 전',
    views: 189,
    likes: 34,
    isHot: false,
    author: 'SV-Watcher'
  },
  {
    id: 'gossip-4',
    content: '알렉스 좆 작은 듯. 보진 못했는데, 수건으로 가렸는데 실루엣이 비쳤음 ㅇㅇ.',
    timestamp: '5시간 전',
    views: 520,
    likes: 154,
    isHot: true,
    author: 'Anonymous'
  },
  {
    id: 'gossip-5',
    content: '아 렉시한테 존나 박고싶다. 무슨 생각했냐? 고백박고 싶다고. 렉시 개착하지 않음?',
    timestamp: '7시간 전',
    views: 180,
    likes: 18,
    isHot: false,
    author: 'lol'
  }
];

export const WORLD_TABS_DATA = [
  {
    id: 'vanguard',
    title: '세이지 밸리 칼리지 (Sage Valley College)',
    subtitle: 'About Sage Valley College',
    description: '미국 매사추세츠주 애머스트에 위치한 세이지 밸리 칼리지는 대학과 동등한 학사 학위 수여 권한을 부여받은 최상위 정예 사설 교육 기관입니다. 작은 학원부터 시작해 오랜 전통을 가졌으며, 최고 품질의 교육으로 뛰어난 인재를 양성합니다.',
    details: [
      {
        label: '자유 운영',
        value: '강의 외 자유로운 분위기. 학생 간 자유롭고 활발한 교류를 유도해 자연스러운 경쟁 문화 형성.'
      },
      {
        label: '학생 규모',
        value: '전체 학년 도합 150명 내외.'
      },
      {
        label: '동아리 활동',
        value: '교내 다양한 분야의 동아리 존재. 전공 외에도 자유로운 문화 탐구 생활환경 구축.'
      }
    ],
    image: 'https://picsum.photos/seed/vanguard-campus/800/600'
  },
  {
    id: 'vleak',
    title: '익명 포럼 SV-Forum',
    subtitle: 'Stories of Sage Valley',
    description: '세이지 밸리 학생들만 접근할 수 있는 익명 커뮤니티 게시판입니다.',
    image: 'https://picsum.photos/seed/vleak-dark/800/600'
  },
  {
    id: 'atmosphere',
    title: '세이지 스톰',
    subtitle: 'About Sage Storm',
    description: '자랑스러운 세이지 밸리의 공식 미식축구 팀입니다. 압도적인 피지컬과 뛰어난 두뇌. 그리고 더할나위 없이 완벽한 합을 자랑합니다.',
    image: 'https://picsum.photos/seed/vanguard-party/800/600'
  }
];

export const EXTERNAL_ARTICLES_DATA: ExternalArticle[] = [
  {
    id: 'news-1',
    source: 'The New York Chronicle',
    title: '베일 벗은 ‘2026 세이지 밸리 칼리지’… 실체는 엘리트 카르텔 양성소?',
    excerpt: '애머스트 외곽에 자리잡은 소규모 사설 교육기관인 세이지 밸리 칼리지(Sage Valley College). 학사 학위 취득 권한을 공식적으로 보유한 이곳은 입학생 대다수가 상위 0.1%의 재계 자녀들로 구성되어 사교와 권력 유착의 중추 역할을 하고 있다는 지적이 끊이지 않는다...',
    date: '2026.05.12',
    category: 'Investigation',
    readTime: '5 min read',
    contentParagraphs: [
      '애머스트 외곽에 자리잡은 소규모 사설 교육기관인 세이지 밸리 칼리지(Sage Valley College). 학사 학위 취득 권한을 공식적으로 보유한 이곳은 입학생 대다수가 상위 0.1%의 재계 자녀들로 구성되어 사교와 권력 유착의 중추 역할을 하고 있다는 지적이 끊이지 않는다.',
      '특히 학계 전문가들은 소수정예 정원 내에서 이뤄지는 폐쇄적인 학생 자치 동아리인 \'Sage Valley Council\'이 사실상의 무형 지배 구도를 형성하고 있다고 꼬집는다.',
      '이에 대한 비판과 우려의 여론에도 불구하고, 세이지 밸리는 전 세계 최고의 가문 자제들을 끌어들이며 그들만의 견고한 네트워크를 구축하고 있다.'
    ]
  },
  {
    id: 'news-2',
    source: 'TechUniverse Daily',
    title: '실리콘밸리가 세이지 밸리 수석 졸업생에게 열광하는 이유',
    excerpt: '매년 단 3명의 엘리트 수석팀에게만 매칭 특전이 주어지는 독점 투자 연계 프로그램. 실리콘밸리 유명 벤처캐피털(VC)과 사설 매칭 협약을 맺고 진행되는 이 독자 학제 운영으로 인해 세이지 밸리 내부에서는 상상을 초월하는 수준의 정보 가십 경쟁이 벌어지고 있다.',
    date: '2026.06.01',
    category: 'Feature',
    readTime: '3 min read',
    contentParagraphs: [
      '매년 단 3명의 엘리트 수석팀에게만 매칭 특전이 주어지는 독점 투자 연계 프로그램. 실리콘밸리 유명 벤처캐피털(VC)과 사설 매칭 협약을 맺고 진행되는 이 독자 학제 운영으로 인해 세이지 밸리 내부에서는 상상을 초월하는 수준의 정보 가십 경쟁이 벌어지고 있다.',
      '이 과정에서 학생들은 합법적인 테두리를 아슬아슬하게 넘나들며 서로를 견제하고, 실리콘밸리로 통하는 단 3장의 티켓을 쟁취하기 위해 치열한 심리전을 벌인다.'
    ]
  },
  {
    id: 'news-3',
    source: 'EduObserver Weekly',
    title: '[단독] 세이지 밸리 칼리지, 익명 커뮤니티 ‘SV-Forum’ 사이버불링 논란',
    excerpt: '최근 세이지 밸리 칼리지 학생들 사이에서 이용되는 익명 커뮤니티 ‘SV-Forum’을 둘러싼 우려가 깊어지고 있다. 일부 이용자들에 의한 무분별한 허위 사실 유포와 특정 학생들을 겨냥한 불특정 다수의 사이버 괴롭힘이 교내 심각한 문제로 떠오르며, 대학 측의 대책 마련을 촉구하는 목소리가 커지고 있다.',
    date: '2026.06.20',
    category: 'Exclusive',
    readTime: '4 min read',
    contentParagraphs: [
      '최근 세이지 밸리 칼리지 학생들 사이에서 이용되는 익명 커뮤니티 ‘SV-Forum’을 둘러싼 우려가 깊어지고 있다. 일부 이용자들에 의한 무분별한 허위 사실 유포와 특정 학생들을 겨냥한 불특정 다수의 사이버 괴롭힘이 교내 심각한 문제로 떠오르며, 대학 측의 대책 마련을 촉구하는 목소리가 커지고 있다.',
      '제보에 따르면 포럼 내부에서는 무분별한 비방글이나 확인되지 않은 사생활 루머가 무차별적으로 게시되고 있으며, 이는 소규모 엘리트 커뮤니티 내부의 갈등을 극대화시키는 주범으로 지목되고 있다.',
      '학교 당국은 "익명성 뒤에 숨어 타인에게 상처를 주는 행위는 용납될 수 없다"며 사이버 학교폭력 예방 교육 및 보안 모니터링 강화를 검토 중이라고 밝혔다.'
    ]
  },
  {
    id: 'news-4',
    source: 'Amherst Sports Herald',
    title: '[기획] 세이지 스톰(Sage Storm), 압도적 피지컬로 대학 리그 상위권 돌풍',
    excerpt: '세이지 밸리 칼리지 전속 미식축구 팀 ‘세이지 스톰(Sage Storm)’의 기세가 매섭다. 압도적인 피지컬과 빈틈없는 전술적 조합을 바탕으로 이번 시즌 강력한 우승 후보들을 차례로 격파하며 대학리그 상위 랭킹에 안착, 스포츠 관계자들의 이목을 집중시키고 있다.',
    date: '2026.06.25',
    category: 'Feature',
    readTime: '6 min read',
    contentParagraphs: [
      '세이지 밸리 칼리지 전속 미식축구 팀 ‘세이지 스톰(Sage Storm)’의 기세가 매섭다. 압도적인 피지컬과 빈틈없는 전술적 조합을 바탕으로 이번 시즌 강력한 우승 후보들을 차례로 격파하며 대학리그 상위 랭킹에 안착, 스포츠 관계자들의 이목을 집중시키고 있다.',
      '시즌 초반 약체로 평가받았던 분석과 달리, 주장을 중심으로 조직된 철저한 팀워크와 고강도 훈련이 빛을 발하고 있다.',
      '다가오는 대학 리그 결승전을 앞두고 세이지 스톰이 만들어낼 새로운 신화에 많은 이들이 기대를 모으고 있다.'
    ]
  }
];
