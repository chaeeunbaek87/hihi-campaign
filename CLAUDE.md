# CLAUDE.md

## 작업 규칙

- 코드를 수정하면 항상 커밋하고 GitHub(`origin`)에 푸시한다.
  - 커밋 메시지는 변경 내용을 간단히 설명한다.
  - 현재 브랜치(`main`)의 원격 브랜치로 푸시한다.

## 환경 메모

- Git for Windows가 설치되어 있다(`C:\Program Files\Git\cmd\git.exe`). GitHub 로그인은 Git Credential Manager에 저장되어 있다.
- 셸에서 `git`을 찾지 못하면 PATH를 새로 읽는다:
  `$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')`
