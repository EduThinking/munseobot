import { DocumentItem } from '../types';

export const INITIAL_DOCUMENTS: DocumentItem[] = [
  {
    id: 'doc-1',
    title: '2024년 상반기 프로젝트 결과 보고서.pdf',
    type: 'pdf',
    fileSize: '2.4 MB',
    location: 'Google Drive',
    createdAt: '2024.03.25',
    updatedAtRelative: '2시간 전',
    tags: ['#업무', '#보고서'],
    status: '요약완료',
    statusBadgeText: '3줄 요약 완료',
    statusBadgeColor: 'mint',
    isStarred: true,
    folder: '업무',
    previewImageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    originalUrl: 'https://drive.google.com/file/d/sample-report/view',
    summary: [
      '2024년 상반기 주요 실적이 목표 대비 115% 초과 달성되었으며, 특히 친환경 솔루션 부문에서 가시적인 성장을 기록했습니다.',
      '운영 비용은 자동화 프로세스 도입으로 전년 동기 대비 12% 절감되었으며, 인력 효율성이 전반적으로 개선되었습니다.',
      '하반기에는 AI 기반 고객 분석 툴을 도입하여 개인화 마케팅 전략을 강화하고, 북미 시장 점유율 확대를 최우선 과제로 설정했습니다.'
    ],
    keywords: ['#친환경솔루션', '#비용절감', '#북미시장', '#자동화'],
    recommendedQuestion: '"북미 시장 확대 전략에 대해 더 자세히 알려줘"',
    botComment: '"이 문서는 작년 실적과 비교했을 때 긍정적인 지표가 많아요. 특히 3페이지의 그래프를 확인해보세요!"'
  },
  {
    id: 'doc-2',
    title: '2024 마케팅 트렌드.pdf',
    type: 'pdf',
    fileSize: '1.8 MB',
    location: '내 컴퓨터',
    createdAt: '2024.03.24',
    updatedAtRelative: '2시간 전',
    tags: ['#마케팅', '#트렌드'],
    status: '요약완료',
    statusBadgeText: '3줄 요약 완료',
    statusBadgeColor: 'mint',
    isStarred: true,
    folder: '아이디어',
    previewImageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    originalUrl: 'https://example.com/marketing-trends-2024.pdf',
    summary: [
      '숏폼 콘텐츠와 AI 자동화 마케팅이 2024년 디지털 트렌드의 중심으로 자리잡았습니다.',
      '고객 개인화 경험 제공이 구매 전환율을 평균 28% 상승시키는 것으로 조사되었습니다.',
      '커뮤니티 중심의 브랜딩 전략이 충성 고객 확보에 핵심적인 역할을 하고 있습니다.'
    ],
    keywords: ['#숏폼콘텐츠', '#개인화마케팅', '#AI자동화', '#커뮤니티'],
    recommendedQuestion: '"숏폼 마케팅 사례를 핵심 위주로 정리해줘"',
    botComment: '"트렌드 리포트 내용 중 AI 마케팅 파트가 특히 흥미로워요! 팀원들과 공유해보세요."'
  },
  {
    id: 'doc-3',
    title: 'AI 활용법 강좌 (유튜브)',
    type: 'youtube',
    fileSize: '동영상 (18분)',
    location: 'YouTube',
    createdAt: '2024.03.23',
    updatedAtRelative: '어제',
    tags: ['#학습', '#AI강좌'],
    status: '학습중',
    statusBadgeText: '학습중...',
    statusBadgeColor: 'yellow',
    isStarred: false,
    folder: '학습',
    previewImageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    originalUrl: 'https://www.youtube.com/watch?v=sample-ai-tutorial',
    summary: [
      '프롬프트 엔지니어링의 기본 원리와 실무 적용 팁을 상세히 해설합니다.',
      '문서 요약, 데이터 추출 및 이미지 생성 워크플로우를 단계별로 안내합니다.',
      '자주 일어나는 환각(Hallucination) 현상을 줄이는 검증 기법을 제시합니다.'
    ],
    keywords: ['#프롬프트', '#워크플로우', '#환각방지', '#유튜브'],
    recommendedQuestion: '"프롬프트 작성법 핵심 3가지는 뭐야?"',
    botComment: '"영상 10분경에 나오는 프롬프트 템플릿이 아주 실용적이에요!"'
  },
  {
    id: 'doc-4',
    title: '경제 지표 해석 블로그',
    type: 'blog',
    fileSize: '웹 아티클',
    location: 'Velog / Naver',
    createdAt: '2024.03.20',
    updatedAtRelative: '3일 전',
    tags: ['#경제', '#스크랩'],
    status: '정리됨',
    statusBadgeText: '정리됨',
    statusBadgeColor: 'gray',
    isStarred: false,
    folder: '개인',
    previewImageUrl: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=800&q=80',
    originalUrl: 'https://blog.naver.com/sample-economy',
    summary: [
      '금리와 물가 상승률 간의 상호작용 및 시장 반응 데이터를 분석합니다.',
      '환율 변동이 수출입 기업 재무구조에 미치는 영향을 다룹니다.',
      '초보자가 읽기 쉬운 주식 시장 선행지표 읽는 법을 정리하였습니다.'
    ],
    keywords: ['#금리인상', '#환율변동', '#선행지표', '#경제블로그'],
    recommendedQuestion: '"금리 인상 시 유의할 점을 요약해줘"',
    botComment: '"쉬운 용어로 잘 작성된 블로그글이에요. 경제 공부할 때 참고하기 딱 좋습니다!"'
  }
];
