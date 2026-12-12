# 초기화된 PC 개발환경 세팅 매뉴얼 (Windows)

작성: 2026-12-12 / 상태: **초안. 실제 PC에서 아직 검증하지 않음**

대상 저장소: https://github.com/alljj2929/memorysports_bigdata (브랜치 `master`)

원칙: **GitHub에 push한 것만 남는다.** PC의 파일은 언제든 사라진다고 본다.

---

## 0. 준비물

- GitHub 계정과 로그인 수단(2단계 인증을 쓰면 휴대폰 등)
- Claude 유료 계정(Pro, Max, Team 등. 무료 플랜은 Claude Code를 쓸 수 없음)
- 인터넷 연결, Chrome

## 1. Portable Git 준비

1. https://git-scm.com/install/windows 에서 **Git for Windows/x64 Portable**을 받는다.
2. 내려받은 파일을 실행해 `C:\PortableGit`에 푼다. (다른 곳에 풀면 아래 경로를 바꾼다.)

## 2. PowerShell 열고 경로 잡기

PowerShell을 새로 열 때마다 실행한다.

```powershell
$env:Path = "C:\PortableGit\cmd;$env:USERPROFILE\.local\bin;$env:Path"
$env:CLAUDE_CODE_GIT_BASH_PATH = "C:\PortableGit\bin\bash.exe"
git --version
```

버전이 나오면 정상.

## 3. Claude Code 확인과 설치

```powershell
claude --version
```

버전이 나오면 4번으로 간다. 명령을 찾을 수 없으면 설치한다.

```powershell
irm https://claude.ai/install.ps1 | iex
```

설치 후 `claude --version`을 다시 실행한다. 여전히 못 찾으면 PowerShell을 새로 열고 2번부터 다시 한다.

## 4. 저장소 가져오기

```powershell
cd $env:USERPROFILE\Documents
git clone https://github.com/alljj2929/memorysports_bigdata.git
cd memorysports_bigdata
git config credential.credentialStore none
git config user.name "내 이름"
git config user.email "GitHub에 등록한 이메일"
git log --oneline -3
```

마지막 명령에서 직전에 push한 커밋이 보이는지 확인한다.

## 5. 작업

```powershell
claude
```

1. 처음이면 브라우저 안내에 따라 로그인한다.
2. `Shift+Tab`으로 Plan 모드를 켠다.
3. 한 번에 한 기능만 요청하고, 계획을 읽은 뒤 승인한다.
4. `speed-cards-prototype\index.html`을 Chrome에서 열어 직접 확인한다.

## 6. 백업 (commit, push)

```powershell
git status
git add -A
git status
```

두 번째 `git status`에서 올라갈 파일을 확인한다. **선수 CSV, 참가자 정보, 훈련 기록, 로그인 정보가 있으면 멈춘다.** `git restore --staged 파일이름`으로 뺀다.

```powershell
git commit -m "feat: 무엇을 했는지"
git push origin master
```

끝나면 GitHub 웹에서 커밋이 올라갔는지 눈으로 확인한다.

### GitHub에 올리지 않는 자료

선수 원본 CSV, 분석 ZIP, 발표 PPT, 참가자 자료는 USB나 비공개 클라우드에 따로 복사한다.

## 7. 끄기 전 정리

```powershell
git status
git log origin/master..HEAD --oneline
```

- 첫 명령에 `nothing to commit`, 두 번째 명령에 아무것도 안 나오면 push가 끝난 상태다. (`.gitignore`에 걸린 파일은 여기에 안 보이므로 따로 챙긴다.)
- Claude Code에서 `/logout`
- GitHub 웹에서 로그아웃
- Windows `자격 증명 관리자`에 GitHub 항목이 남았으면 삭제
- 필요하면 GitHub `Settings > Applications`에서 Git Credential Manager 권한 해제

## 8. 복구 시험 (한 번은 꼭)

```powershell
cd $env:USERPROFILE\Documents
git clone https://github.com/alljj2929/memorysports_bigdata.git restore-test
```

`restore-test`의 `index.html`을 열어 방금 작업한 기능이 있는지 본다. 없으면 백업이 안 된 것이다.

## 9. 막힐 때

| 증상 | 할 일 |
|---|---|
| `git`을 찾을 수 없음 | 2번을 다시 실행. 압축을 푼 경로 확인 |
| `claude`를 찾을 수 없음 | 2번을 다시 실행. `$env:USERPROFILE\.local\bin\claude.exe`가 있는지 확인 |
| `irm`을 인식할 수 없음 | CMD가 아니라 PowerShell에서 실행 |
| push가 거절됨(non-fast-forward) | `git pull --rebase origin master` 후 다시 push. 충돌이 나면 멈추고 물어본다 |
| 설치가 막힘(학교 PC 정책 등) | 웹의 claude.ai/code를 사용 |

## 10. 확인 기록

실제로 해 보면서 채운다.

| 단계 | 날짜 | 됨 / 안 됨 | 메모(오류 문구, 걸린 시간) |
|---|---|---|---|
| 1 Portable Git | | | |
| 2 경로 | | | |
| 3 Claude Code | | | |
| 4 clone | | | |
| 5 작업 | | | |
| 6 push | | | |
| 7 정리 | | | |
| 8 복구 시험 | | | |

## 참고

- Claude Code 설치: https://code.claude.com/docs/en/setup
- Git for Windows: https://git-scm.com/install/windows
