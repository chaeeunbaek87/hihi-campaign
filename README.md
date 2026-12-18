# 더현대Hi 기획전 운영 사이트

담당자는 기획 · 편성까지 전체를 관리하고, MD는 주소로 들어와 팀 · 이름을 적고 바로 취합 항목을 작성하는 사이트예요.
GitHub Pages로 화면을 올리고, 데이터는 Firebase(Firestore)에 저장해요. MD는 따로 가입하거나 로그인하지 않아도 돼요.

## 폴더 구성
| 파일 | 내용 |
|---|---|
| index.html | 화면 뼈대 · 공통 스타일 · 스크립트 불러오기 |
| config.js | Firebase 연결 정보, 관리자 · 담당자 구글 계정 (직접 채워야 함) |
| platform.js | Firebase 연결 · 로그인(관리자 / 담당자 / MD) · 데이터 파일 넣기 |
| page.js | 기획전 페이지 만들기 (미리보기 · HTML 내보내기) |
| core.js | 공통: 권한 · 메뉴 · MD 노출 설정 · 팀 칩 · 서식 편집기 · 팝업 · 저장 |
| cal.js | 진행 단계 13개 · 일정 캘린더 |
| v-today.js | 투데이 (캘린더 · 밀린 일 · 새 피드백) |
| v-plan.js | 캠페인 기획 (HTML 초안 · 피드백 · 모듈 구성) |
| v-theme.js | 테마 기본 정보 · 보고 자료 |
| v-ref.js | 모듈 레퍼런스 · 기획전 히스토리 |
| v-collect.js | 취합 (상품 · 혜택 · 라이브 · 이벤트 · 내 항목) · 검색 |
| v-slots.js | 편성 |
| firestore.rules | 데이터 접근 규칙 (Firebase 콘솔에 붙여 넣기) |
| firebase.json | Firebase Hosting을 쓸 때만 필요 |

## 권한
| 화면 | 누가 | 할 수 있는 것 |
|---|---|---|
| 관리자 | `config.js`의 `ADMIN_EMAILS` | 전부. 메뉴별 MD 노출 설정(공개 / 비공개 / 기간), 취합 잠금, 새 기획전 |
| 담당자 | `config.js`의 `MANAGER_EMAILS` | 기획 · 일정 · 피드백 답변 · 세팅 (MD 노출 설정은 불가) |
| MD | 로그인 없이 주소로 접속 | 관리자가 공개한 메뉴만. 취합 작성, 캠페인 기획에 피드백 |

- 관리자 · 담당자는 왼쪽 아래 **화면** 버튼으로 담당자 · MD 화면을 미리 볼 수 있어요.
- 담당자를 추가하려면 `config.js`의 `MANAGER_EMAILS`와 `firestore.rules`의 목록 두 곳에 계정을 넣고, Firebase 콘솔 규칙에도 다시 붙여 넣어 주세요.
- 주소 끝에 `?demo`를 붙이면 실제 데이터와 상관없이 이 브라우저에서만 시험해 볼 수 있어요.

※ `HiHi2027_데이터_1214.json`(취합 데이터)은 GitHub에 올리지 마세요. 사이트에서 한 번만 올리면 Firestore에 저장돼요.

## 1. Firebase 프로젝트 만들기 (약 10분)
1. https://console.firebase.google.com 에서 **프로젝트 추가** → 이름 입력(예: hihi-campaign) → Google 애널리틱스는 꺼도 됨
2. 프로젝트 홈에서 **웹(</>)** 아이콘 → 앱 이름 입력 → 등록 → 화면에 나오는 `firebaseConfig` 값을 복사
3. `config.js`를 열어 `apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId` 값을 붙여 넣고, `ADMIN_EMAILS`에 담당자 구글 계정을 적기
4. 왼쪽 메뉴 **빌드 > Authentication** → 시작하기 → 로그인 방법에서 **익명**, **Google** 두 가지를 사용 설정
5. **빌드 > Firestore Database** → 데이터베이스 만들기 → 위치 `asia-northeast3 (서울)` → 프로덕션 모드
6. Firestore **규칙** 탭에 `firestore.rules` 내용을 통째로 붙여 넣고, `'담당자구글계정@gmail.com'`을 실제 담당자 계정(소문자)으로 바꾼 뒤 **게시**

## 2. GitHub에 올리기 (약 5분)
1. GitHub에서 **New repository** → 이름 입력(예: hihi-campaign) → Create
2. **Add file > Upload files**로 이 폴더의 파일을 올리기 (index.html, config.js, platform.js, .nojekyll 등)
3. 저장소 **Settings > Pages** → Source: `Deploy from a branch`, Branch: `main` / `(root)` → Save
4. 1-2분 뒤 상단에 나오는 주소 확인: `https://GitHub아이디.github.io/저장소이름/`
5. Firebase 콘솔 **Authentication > 설정 > 승인된 도메인**에 `GitHub아이디.github.io` 추가 (안 하면 담당자 구글 로그인이 막힘)

## 3. 처음 열기
1. 사이트 주소로 들어가 왼쪽 아래 **담당자 로그인** → 담당자 구글 계정 선택
2. 상단에 뜨는 **데이터 파일 올리기** → `HiHi2027_데이터_1214.json` 선택 (HiHi 2027 모듈 29개 · 취합 365건 · 편성 5건이 들어감)
3. MD에게 사이트 주소만 공유. MD는 들어와서 **작성자 정보 입력**(팀 · 이름) 후 바로 작성

## 수정할 때
- 화면이나 기능을 바꾸면 바뀐 파일을 GitHub에 다시 올리면 돼요. 데이터는 그대로 남아요.

## 알아 둘 점
- 권한: 기획 · 편성 수정은 관리자 · 담당자만 가능. MD는 관리자가 공개한 메뉴만 보고, 취합 작성과 피드백을 남길 수 있어요.
- 무료 사용량(Spark 요금제): 하루 읽기 5만 건 · 쓰기 2만 건. 취합 365건 기준으로 하루 100회 이상 접속해도 충분해요.
- config.js의 Firebase 값은 공개돼도 괜찮은 값이에요. 데이터 보호는 Firestore 규칙이 맡아요.
- Firebase 값을 비워 두면 '데모 모드'로 열려요. 이 브라우저에만 저장되고 다른 사람과 공유되지 않아요.
