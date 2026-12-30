export const portfolio = {
  ko: {
    navigation: { profile: '소개', projects: '프로젝트', experience: '경력', expertise: '역량', contact: '연락처' },
    eyebrow: 'BACKEND ENGINEER · APPLICATION OWNER',
    role: '제조·품질 업무의 흐름을 안정적인 백엔드 시스템으로 연결합니다.',
    intro: '전사 시스템을 요구사항 분석부터 운영까지 책임져 온 5년 차 Java/Spring 백엔드 엔지니어입니다.',
    availability: '현재 재직 중 · Backend Engineering',
    highlightsTitle: '주요 성과',
    highlights: [
      ['7일+ → 1일', '시설공사 결재 처리 기간 단축 (특별공로상)'],
      ['1주 내', '외부 보안 진단 취약점 조치'],
      ['91개 메뉴', '13개 업무 영역의 전사 업무 포털 개발·운영'],
      ['약 70%', 'Quality Portal 주요 기능 구현 (초기 셋업 멤버)']
    ],
    profileTitle: '소개',
    profileText: '전사 포털과 제조·품질 시스템의 개발과 운영을 담당합니다. 레거시 업무 시스템을 웹으로 전환하고, MES·WMS·SAP 및 해외 법인 시스템을 연결해 왔습니다. 현재는 전사 문서를 자연어로 탐색하는 AI Agent를 구축하고 있습니다.',
    facts: [['직무', 'Backend Engineer · Application Owner'], ['경력', 'Amkor Technology Korea · 2021.08 - 현재'], ['주요 분야', '전사 포털 · 제조·품질 시스템 · 시스템 연계']],
    projectsTitle: '주요 프로젝트',
    projectsLead: '각 프로젝트를 과제, 수행한 일, 성과 순으로 정리했습니다.',
    projectLabels: { role: '역할', challenge: '과제', actions: '수행', result: '성과' },
    projects: [
      {
        diagram: 0, title: '전사 업무 포털', subtitle: 'Enterprise Portal', period: '2022.03 - 현재', role: 'Application Owner',
        tags: ['Java', 'Spring', 'React', 'JPA', 'MSSQL'],
        summary: '전자결재, 작업지침서, 교육, 설비·품질·제조 업무를 처리하는 13개 업무 영역, 91개 메뉴의 전사 업무 포털입니다.',
        challenge: 'IBM Notes 기반 업무 애플리케이션과 오프라인 시설공사 결재로 처리가 지연되고 이력이 분산돼 있었습니다.',
        actions: ['현업 요구사항 분석부터 데이터 모델·DB 스키마·백엔드 기능 설계 및 구현', 'IBM Notes 업무 애플리케이션을 자체 개발 웹 애플리케이션으로 전환', '결재 경로·권한·메일 알림·스케줄 작업 관리와 운영 장애 1차 대응'],
        result: '시설공사 결재 기간을 7일 이상에서 1일로 단축(특별공로상)하고, 상용 솔루션 대체로 라이선스 비용을 절감했습니다.'
      },
      {
        diagram: 3, title: '문서 검색 AI Agent', subtitle: 'Azure AI Foundry Research', period: '2026.02 - 현재', role: '전체 구조 설계·구축 총괄',
        tags: ['Azure AI Foundry', 'FastAPI', 'OCR', 'React', 'MSSQL'],
        summary: '전사 작업지침서와 SOP 문서를 자연어로 탐색해 필요한 절차와 근거 문서를 찾는 AI Agent입니다. 단계적으로 고도화하고 있습니다.',
        challenge: '대량의 문서와 이미지를 파싱하면서 처리가 지연되고 검색 결과의 품질이 떨어지는 문제가 있었습니다.',
        actions: ['포털의 문서 등록·변경·삭제 이벤트를 FastAPI 서버와 연동하는 구조 설계', 'OCR·텍스트 전처리·검색 데이터 적재 파이프라인 구성', 'AI Foundry 기반 검색 관련도 개선과 UI/API 연동'],
        result: '파싱·OCR·검색 처리 흐름을 분리해 응답성을 개선하고, 문서 처리부터 검색 응답까지 이어지는 서비스 흐름을 구현했습니다.'
      },
      {
        diagram: 4, title: '전사 시스템 통합', subtitle: 'MES · WMS · SAP Integration', period: '2022.03 - 현재', role: '인터페이스 설계·개발',
        tags: ['REST API', 'SOAP', 'MES', 'WMS', 'SAP'],
        summary: '전사 업무 포털을 중심으로 MES, WMS, SAP 및 해외 법인 시스템을 연결합니다.',
        challenge: '품질 부적합 자재가 후속 공정으로 넘어갈 위험과 수작업 처리 오류를 줄여야 했습니다.',
        actions: ['품질 부적합 등록 시 MES Lot을 조회해 자동 Hold 하는 API 개발', '해외 법인별 MES 환경과 업무 규칙에 맞춘 연계 로직 적용', 'WMS 스크랩 관리 REST API, SAP SOAP 연계, 승인 데이터 연동'],
        result: '부적합 자재의 후공정 유입을 차단하고 시스템 간 데이터 정합성을 높였습니다.'
      },
      {
        diagram: 1, title: '전자 입찰 시스템', subtitle: 'Secure Delivery · DevSecOps', period: '2023.01 - 현재', role: '보안 조치 대응 총괄',
        tags: ['Java', 'Spring', 'JSP', 'SAML', 'CodeQL'],
        summary: '구매·외주 입찰 공고부터 협력업체 견적 제출, 최종 선정까지 관리하는 전자 입찰 시스템입니다.',
        challenge: '외부 협력사가 접속하는 DMZ 애플리케이션의 보안 취약점을 지속적으로 관리해야 했습니다.',
        actions: ['취약점 분석·개선과 정기 침투 테스트 지적사항 조치', '임직원 SAML SSO 및 외부 협력사 MFA 적용', 'GitHub Enterprise 이관, Actions·CodeQL 기반 CI/CD와 정적 분석 구축'],
        result: '외부 보안 진단에서 발견된 취약점을 1주 내에 조치하고 정기 보안 분석 체계를 마련했습니다.'
      },
      {
        diagram: 2, title: 'Quality Portal', subtitle: 'Global Quality Data Platform', period: '2023.06 - 2025.02', role: '초기 셋업 멤버',
        tags: ['Python', 'Flask', 'Pandas', 'MSSQL', 'SAML'],
        summary: '한국·필리핀·대만 법인의 품질 데이터를 입력하고 주요 지표를 조회하는 대시보드입니다.',
        challenge: '사내 첫 Python 웹 애플리케이션이어서 공통 구조, 인증, 개발·배포 기준을 새로 정해야 했습니다.',
        actions: ['웹사이트 초기 구조와 공통 기능 구축, 주요 기능의 약 70% 구현', 'Pandas 데이터 가공과 ApexCharts·Chart.js 대시보드 구현', '사내 웹 최초의 SAML SSO 적용, 해외 개발자와 협업'],
        result: 'Python 서비스의 개발·배포·운영 기준과 SSO 인증 방식의 선례를 만들었습니다.'
      },
      {
        diagram: 5, title: '데이터 이관 · 업무 자동화', subtitle: 'Python Automation', period: '2021 - 현재', role: '도구 자체 개발 · 사내 강사',
        tags: ['Python', 'ETL', 'Automation'],
        summary: 'IBM Notes 비정형 데이터 이관과 반복 업무를 자동화한 도구 개발 및 교육입니다.',
        challenge: '표준작업지침서와 첨부파일을 수작업으로 이관하면 수개월이 걸릴 수 있었습니다.',
        actions: ['추출·변환·적재(ETL) 자동화 도구 개발', '반복 실행 가능한 검증 절차로 이관 데이터 정합성 확보', 'Python 기초 및 사무자동화 사내 교육 진행'],
        result: '데이터 이관을 자동화해 프로젝트 기간을 단축했습니다.'
      }
    ],
    experienceTitle: '경력',
    company: 'Amkor Technology Korea',
    position: 'IT 웹 서비스 총괄 · 책임 IT 엔지니어 · 인천',
    employment: '2021.08 - 현재',
    timeline: [
      ['2026', '전사 문서 검색 AI Agent 설계·구축 착수'],
      ['2024', '시설공사 결재 디지털 전환으로 특별공로상(안전관리) 수상'],
      ['2023', '전자 입찰 시스템 담당, 글로벌 Quality Portal 초기 구축'],
      ['2022', '전사 업무 포털·시스템 연계 담당, 개발자 포럼에서 React/Spring 발표'],
      ['2021', '입사 후 인사팀 파견에서 Python 업무 자동화, 사내 Python 강사']
    ],
    competenciesTitle: '핵심 역량',
    competencies: [
      ['Application Ownership', '요구사항 분석, 우선순위 조율, 설계, 개발, 배포와 운영을 담당합니다.'],
      ['Integration Engineering', 'REST API와 SOAP을 활용해 전사 시스템과 해외 법인을 연결합니다.'],
      ['Secure Delivery', '인증과 입력값 검증을 강화하고 CI/CD 및 정적 분석 체계를 적용합니다.']
    ],
    stackTitle: '기술 스택',
    credentialsTitle: '학력 · 자격 · 어학',
    credentials: [
      ['학력', '인천대학교 임베디드 시스템 소프트웨어공학과 학사 (2016.03 - 2022.02, 4.01/4.5)'],
      ['교육', '성균관대학교 MS Azure ML & AI 서비스 활용 과정, 16시간 (2026.05)'],
      ['자격', 'SQLD (2025.11)'],
      ['어학', 'TOEIC Speaking 140 (IH) · 2028.01까지 유효'],
      ['수상', '특별공로상(안전관리) · 앰코테크놀로지코리아 K5 공장장 (2024.09)']
    ],
    workTitle: '발표 및 교육',
    work: ['React/Spring 소개 · 사내 개발자 포럼 (2022.12)', 'Python 기초 문법 교육 · 사내 강사 (2021)', 'Python 사무자동화 실무 교육 · 사내 강사 (2021)'],
    closing: '업무 도메인과 데이터 흐름을 이해하고, 개발부터 운영까지 책임지는 백엔드 엔지니어입니다.',
    contactLabel: 'Contact'
  },
  en: {
    navigation: { profile: 'Profile', projects: 'Projects', experience: 'Experience', expertise: 'Skills', contact: 'Contact' },
    eyebrow: 'BACKEND ENGINEER · APPLICATION OWNER',
    role: 'I connect manufacturing and quality workflows through reliable backend systems.',
    intro: 'A Java/Spring backend engineer in my fifth year, owning enterprise systems from requirements through operations.',
    availability: 'Currently employed · Backend Engineering',
    highlightsTitle: 'Key results',
    highlights: [
      ['7+ days → 1', 'Construction approval turnaround (special contribution award)'],
      ['Within 1 week', 'Remediation of external security assessment findings'],
      ['91 menus', 'Enterprise portal across 13 business domains'],
      ['About 70%', 'Of core Quality Portal features built as a founding member']
    ],
    profileTitle: 'Profile',
    profileText: 'I develop and operate enterprise portals and manufacturing and quality systems. I have moved legacy applications to the web and connected MES, WMS, SAP, and overseas systems. I am now building an AI agent for natural-language search of enterprise documents.',
    facts: [['Role', 'Backend Engineer · Application Owner'], ['Experience', 'Amkor Technology Korea · Aug 2021 - Present'], ['Focus', 'Enterprise portals · Manufacturing and quality systems · Integration']],
    projectsTitle: 'Selected Projects',
    projectsLead: 'Each project is summarized by its challenge, my work, and the result.',
    projectLabels: { role: 'Role', challenge: 'Challenge', actions: 'What I did', result: 'Result' },
    projects: [
      {
        diagram: 0, title: 'Enterprise Portal', subtitle: 'Enterprise Portal', period: 'Mar 2022 - Present', role: 'Application Owner',
        tags: ['Java', 'Spring', 'React', 'JPA', 'MSSQL'],
        summary: 'A portal with 13 business domains and 91 menus covering approvals, work instructions, training, equipment, quality, and manufacturing.',
        challenge: 'IBM Notes business applications and offline construction approvals caused delays and scattered records.',
        actions: ['Analyzed requirements and designed data models, database schemas, and backend features', 'Migrated IBM Notes applications to in-house web applications', 'Managed approval routes, permissions, email alerts, scheduled jobs, and first-line incident response'],
        result: 'Cut construction approval from more than seven days to one (special contribution award) and reduced license costs by replacing commercial software.'
      },
      {
        diagram: 3, title: 'Document Search AI Agent', subtitle: 'Azure AI Foundry Research', period: 'Feb 2026 - Present', role: 'Led architecture design and build',
        tags: ['Azure AI Foundry', 'FastAPI', 'OCR', 'React', 'MSSQL'],
        summary: 'An AI agent that searches work instructions and SOPs in natural language and surfaces procedures with source documents. Still being extended.',
        challenge: 'Parsing large volumes of documents and images slowed processing and lowered search quality.',
        actions: ['Designed the integration between portal document lifecycle events and a FastAPI server', 'Built the OCR, text preprocessing, and search ingestion pipeline', 'Improved AI Foundry search relevance and connected the UI and API'],
        result: 'Separated parsing, OCR, and search flows to improve responsiveness, delivering one flow from document processing to search answers.'
      },
      {
        diagram: 4, title: 'Enterprise System Integration', subtitle: 'MES · WMS · SAP Integration', period: 'Mar 2022 - Present', role: 'Interface design and development',
        tags: ['REST API', 'SOAP', 'MES', 'WMS', 'SAP'],
        summary: 'Connects the enterprise portal with MES, WMS, SAP, and overseas site systems.',
        challenge: 'Nonconforming material could reach subsequent processes, and manual handling was error-prone.',
        actions: ['Built an API that looks up the MES Lot and holds it when a nonconformance is registered', 'Adapted the integration to each overseas site’s MES environment and business rules', 'Delivered WMS scrap REST APIs, SAP SOAP services, and approval data integration'],
        result: 'Blocked nonconforming material from later processes and improved data consistency across systems.'
      },
      {
        diagram: 1, title: 'Electronic Bidding System', subtitle: 'Secure Delivery · DevSecOps', period: 'Jan 2023 - Present', role: 'Led security remediation',
        tags: ['Java', 'Spring', 'JSP', 'SAML', 'CodeQL'],
        summary: 'Covers procurement announcements, supplier quotations, and final selection.',
        challenge: 'A DMZ application used by external suppliers required continuous vulnerability management.',
        actions: ['Analyzed and fixed vulnerabilities and periodic penetration-test findings', 'Applied SAML SSO for employees and MFA for external suppliers', 'Moved code to GitHub Enterprise and set up Actions and CodeQL CI/CD and static analysis'],
        result: 'Remediated external assessment findings within one week and established recurring security analysis.'
      },
      {
        diagram: 2, title: 'Quality Portal', subtitle: 'Global Quality Data Platform', period: 'Jun 2023 - Feb 2025', role: 'Founding team member',
        tags: ['Python', 'Flask', 'Pandas', 'MSSQL', 'SAML'],
        summary: 'A dashboard for entering quality data and tracking key metrics across Korea, the Philippines, and Taiwan.',
        challenge: 'As the company’s first Python web application, it needed a new shared structure, authentication, and delivery standards.',
        actions: ['Built the initial structure and shared features, implementing about 70% of core functionality', 'Processed data with Pandas and built ApexCharts and Chart.js dashboards', 'Applied the first SAML SSO among internal web apps and worked with an overseas developer'],
        result: 'Set a precedent for Python development, deployment, operations, and SSO authentication.'
      },
      {
        diagram: 5, title: 'Data Migration · Automation', subtitle: 'Python Automation', period: '2021 - Present', role: 'Tool author · Internal instructor',
        tags: ['Python', 'ETL', 'Automation'],
        summary: 'Tools and training for IBM Notes data migration and recurring work.',
        challenge: 'Migrating work instructions and attachments by hand could have taken months.',
        actions: ['Developed extract, transform, and load automation', 'Added repeatable validation to keep migrated data consistent', 'Delivered internal Python and office-automation training'],
        result: 'Shortened the project by automating the data migration.'
      }
    ],
    experienceTitle: 'Experience',
    company: 'Amkor Technology Korea',
    position: 'IT web services lead · Senior IT Engineer · Incheon',
    employment: 'Aug 2021 - Present',
    timeline: [
      ['2026', 'Started designing and building an enterprise document search AI agent'],
      ['2024', 'Received a safety special contribution award for digitizing construction approvals'],
      ['2023', 'Took on the electronic bidding system and co-founded the global Quality Portal'],
      ['2022', 'Took on the enterprise portal and integrations; presented React/Spring at the developer forum'],
      ['2021', 'Joined; automated HR work with Python on secondment and taught Python internally']
    ],
    competenciesTitle: 'Core Competencies',
    competencies: [
      ['Application Ownership', 'Own requirements, prioritization, design, development, deployment, and operations.'],
      ['Integration Engineering', 'Connect enterprise systems and global sites using REST APIs and SOAP.'],
      ['Secure Delivery', 'Strengthen authentication and input validation and apply CI/CD and static analysis.']
    ],
    stackTitle: 'Technical Stack',
    credentialsTitle: 'Education & Credentials',
    credentials: [
      ['Education', "B.S. Embedded Systems Software Engineering, Incheon National University (Mar 2016 - Feb 2022, 4.01/4.5)"],
      ['Training', 'MS Azure ML & AI services, Sungkyunkwan University, 16 hours (May 2026)'],
      ['Certification', 'SQLD (Nov 2025)'],
      ['Language', 'TOEIC Speaking 140 (IH) · valid through Jan 2028'],
      ['Award', 'Safety Special Contribution Award, Amkor Technology Korea K5 plant manager (Sep 2024)']
    ],
    workTitle: 'Presentations & Training',
    work: ['React/Spring introduction · Internal developer forum (Dec 2022)', 'Python fundamentals · Internal instructor (2021)', 'Python office automation · Internal instructor (2021)'],
    closing: 'A backend engineer who understands business data flows and owns systems from delivery through operations.',
    contactLabel: 'Contact'
  }
}

export const stack = [
  ['Backend', ['Java 21', 'Spring', 'Spring Data JPA', 'Python', 'FastAPI', 'Flask']],
  ['Frontend', ['React', 'ExtJS', 'JSP', 'JavaScript']],
  ['Database', ['MSSQL', 'MySQL']],
  ['Integration', ['REST API', 'SOAP', 'MES', 'WMS', 'SAP']],
  ['Security & Delivery', ['SAML SSO', 'Mail OTP', 'CodeQL', 'GitHub Enterprise', 'GitHub Actions', 'Maven']],
  ['AI & Automation', ['Azure AI Foundry', 'OCR', 'Python ETL', 'GitHub Copilot', 'MCP']]
]
