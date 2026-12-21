/* ① Firebase 콘솔 > 프로젝트 설정 > 내 앱(웹)에서 복사한 값을 붙여 넣으세요.
   비워 두면 '데모 모드'로 열려요(이 브라우저에만 저장, 다른 사람과 공유 안 됨). */
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyAPSDFCCtBCjtkBIgGEbPCdOhWEOf7JISA",
  authDomain: "hihi-campaign.firebaseapp.com",
  projectId: "hihi-campaign",
  storageBucket: "hihi-campaign.firebasestorage.app",
  messagingSenderId: "198473594272",
  appId: "1:198473594272:web:518dd5f784e577c3b7e0c5"
};

/* ② 관리자 구글 계정 (모든 권한 · MD 노출 설정은 관리자만). firestore.rules 안의 주소와 똑같이 적어 주세요. */
window.ADMIN_EMAILS = [
  "chaeeunbaek87@gmail.com"
];

/* ③ 담당자는 계정을 적지 않아요. 관리자 화면 왼쪽 아래 [링크 공유]에서 담당자 링크를 복사해 보내면, 그 링크로 들어온 사람이 담당자가 돼요. */
