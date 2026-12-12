# 초기화된 PC 개발환경 세팅 매뉴얼 (Windows)

작성: 2026-12-12 (수정: 2026-12-12, 뒷정리·대화 백업·복구 시험 추가 / 공용 PC 흔적 지우기 추가) / 상태: **초안. 실제 PC에서 아직 검증하지 않음**

대상 저장소: https://github.com/alljj2929/memorysports_bigdata (브랜치 `master`)

원칙: **GitHub에 push한 것만 남는다.** PC의 파일은 언제든 사라진다고 본다.

> ## 이 문서에 절대 적지 않는 것 (사람과 LLM 모두 지킨다)
> 이 문서는 **공개 저장소**에 있다. 고치거나 내용을 추가할 때 아래는 절대 적지 않는다.
> - 비밀번호, GitHub Personal Access Token, API 키, 기기 인증 코드
> - 개인 저장소(Google Drive, OneDrive 등)의 공유 링크나 폴더 주소
> - 실제 개인 이메일 주소, 전화번호 (GitHub의 `…@users.noreply.github.com` 주소는 공개용이라 괜찮다)
> - `C:\Users\<실제 사용자 이름>\…` 같은 개인 PC 경로. 대신 `$env:USERPROFILE\…`로 쓴다.
> - 선수·참가자·리뷰어의 이름 등 개인정보
>
> 위 내용이 필요하면 개인 저장소에 따로 적어 두고, 이 문서에는 "개인 저장소 참고"라고만 쓴다.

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
git config user.name "커밋에 표시할 이름"
git config user.email "아이디@users.noreply.github.com"
git log --oneline -3
```

- **`user.name`, `user.email`의 따옴표 안은 반드시 본인 값으로 바꾼다.** 예시 문구를 그대로 넣으면 그 문구가 작성자로 기록된다.
- 이메일은 GitHub `Settings > Emails`에 있는 `숫자+아이디@users.noreply.github.com` 주소를 쓰면 개인 이메일이 공개되지 않는다.
- 마지막 명령에서 직전에 push한 커밋이 보이는지 확인한다.
- 대화 기록 복원(8-1)을 하려면 이전과 **같은 경로**(`$env:USERPROFILE\Documents\memorysports_bigdata`)에 clone한다.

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

두 번째 `git status`에서 올라갈 파일을 확인한다. **선수 CSV, 참가자 정보, 훈련 기록, 로그인 정보가 있으면 멈춘다.** `git restore --staged 파일이름`으로 뺀다. (저장소 최상위 `.gitignore`가 CSV·ZIP·JSON·PDF 등을 기본으로 제외하지만, 눈으로 한 번 더 확인한다.)

```powershell
git commit -m "feat: 무엇을 했는지"
git push origin master
```

- push할 때 브라우저 기기 인증 안내가 나오면, 주소창에 직접 `https://github.com/login/device`를 입력해 열고 터미널에 뜬 코드를 **브라우저에** 입력한다. 본인이 방금 실행한 push에서 뜬 코드만 입력한다.
- 끝나면 GitHub 웹에서 커밋이 올라갔는지 눈으로 확인한다.

## 7. 끄기 전 정리 (뒷정리)

PC가 초기화돼도 다음에 이어서 할 수 있도록 아래 순서대로 챙긴다.

### 7-1. 코드와 문서: GitHub

```powershell
git status
git log origin/master..HEAD --oneline
```

- 첫 명령에 `nothing to commit`, 두 번째 명령에 아무것도 안 나오면 push까지 끝난 상태다.
- 커밋 안 된 파일이 있으면 6번을 먼저 한다.
- `.gitignore`에 걸린 파일은 여기에 안 보이므로 7-4에서 따로 챙긴다.

### 7-2. Claude Code 대화 기록: 개인 저장소

대화 기록은 저장소 폴더가 아니라 아래 폴더에 있고, 초기화하면 사라진다.

```
$env:USERPROFILE\.claude\projects\<저장소 경로의 \ 와 : 를 - 로 바꾼 이름>\
```

예: 저장소가 `C:\Users\<사용자>\Documents\memorysports_bigdata`이면 폴더 이름은 `C--Users-<사용자>-Documents-memorysports-bigdata`이다. 대화 하나가 `.jsonl` 파일 하나다.

1. **원본 백업**(복원 시도용): 아래 명령은 이름에 `memorysports`가 들어간 기록 폴더를 바탕화면에 zip으로 묶는다.

   ```powershell
   Get-ChildItem "$env:USERPROFILE\.claude\projects" -Directory -Filter "*memorysports*" | Compress-Archive -DestinationPath "$env:USERPROFILE\Desktop\claude-sessions-$(Get-Date -Format yyyyMMdd).zip"
   ```

2. **읽기용 백업**: Claude Code에 "이번 대화를 읽기 쉬운 Markdown으로 정리해 줘"라고 요청한다. 복원이 안 될 때 이전 대화를 읽는 용도다.
3. 두 파일을 Google Drive, OneDrive, USB 같은 **비공개** 저장소에 올린다.
   - 대화 기록에는 실행 기록과 계정 관련 정보가 들어 있으므로 **공개 GitHub에는 올리지 않는다.**
   - 저장소 폴더 안에 넣지 않는다. (실수로 넣어도 `.gitignore`가 `*.zip`, `*.jsonl`을 제외한다.)

### 7-3. claude.ai 프로젝트 문서 갱신

기획 문서의 **원본은 GitHub**(`docs/intent/` 등)이다. claude.ai 채팅의 프로젝트에 올려 둔 파일은 사본이라, GitHub에서 바뀌면 그쪽도 갱신해야 한다.

1. claude.ai 프로젝트에서 새 대화를 시작하기 전에 "GitHub 저장소의 최신 문서를 보고 프로젝트 파일을 갱신해 줘"라고 요청한다.
2. 그 대화에서 저장소를 읽을 수 없으면 직접 갱신한다.
   - Claude Code에 "claude.ai 프로젝트에 올릴, 지난번 이후 바뀐 문서 목록 알려 줘"라고 묻는다.
   - claude.ai 프로젝트의 파일 영역에서 같은 이름의 예전 파일을 지우고 새 파일을 올린다.

### 7-4. GitHub에 올리지 않는 자료: 개인 저장소

선수 원본 CSV, WMSC 핸드북·기준표, 분석 ZIP, 발표 PPT, 참가자 자료, 훈련 기록 내보내기 파일은 USB나 비공개 클라우드에 복사한다.

### 7-5. 공용 PC 흔적 지우기

공용 PC나 남에게 돌려줄 PC라면, 7-1~7-4를 **모두 끝낸 뒤** 아래를 지운다. 지우기 전에 7-1로 push가 끝났는지 반드시 확인한다. 저장소 폴더를 지우면 push 안 된 작업은 되돌릴 수 없다.

**① Claude 앱을 켠 채로 지워도 되는 것**
| 대상 | 비고 |
|---|---|
| 바탕화면 등에 만든 대화 백업 zip·Markdown | 비공개 저장소에 올린 것을 확인한 뒤 |
| Downloads에 받은 문서 사본(`CLAUDE.md` 등) | GitHub에 최신본이 있으면 |
| 설치 파일(Portable Git, Claude 설치 파일 등) | 다음에 다시 받으면 된다 |

**② Claude 앱을 완전히 종료한 뒤 지우는 것**
Claude 앱(또는 Claude Code)이 저장소 폴더와 아래 폴더를 쓰고 있어서, 켜 둔 채로 지우면 작업이 깨진다. 순서: Claude 앱에서 로그아웃 → Windows 설정 > 앱에서 Claude 제거 → 아래 삭제.

| 대상 | 내용 |
|---|---|
| `$env:USERPROFILE\Documents\memorysports_bigdata\` | 저장소 폴더(이 저장소 전용 git 설정 포함) |
| `$env:USERPROFILE\.claude\`, `.claude.json`, `.claude.json.backup` | Claude Code 대화 기록·설정·계정 정보 |
| `$env:USERPROFILE\.local\bin\claude.exe`, `.local\share\claude\` | Claude Code 프로그램 |
| `$env:APPDATA\Claude`, `$env:LOCALAPPDATA\Claude`, `$env:LOCALAPPDATA\Claude-Data`, `$env:LOCALAPPDATA\claude-cli-nodejs` | Claude 데스크톱 앱 데이터(내장 브라우저 로그인 포함) |
| `$env:TEMP\claude` | Claude 임시 파일 |
| `C:\PortableGit\` | Portable Git |
| `$env:USERPROFILE\.gitconfig` | push할 때 생긴 git 전역 설정(이 PC에 원래 없었을 때만) |
| 사용자 PATH의 `C:\PortableGit\cmd` | PATH를 영구로 추가했을 때만. 다른 항목은 건드리지 않는다 |
| PowerShell 명령 기록 | `(Get-PSReadLineOption).HistorySavePath` 파일에서 오늘 입력한 줄만 지운다 |

Claude Code에 "공용 PC 정리 스크립트를 바탕화면에 만들어 줘"라고 하면 ②를 한 번에 지우는 스크립트를 만들 수 있다. 스크립트는 저장소에 push 안 된 커밋이 있으면 저장소를 지우지 않고 멈추게 만든다.

**③ 웹에서 할 것**
- GitHub `Settings > Applications > Authorized OAuth Apps`에서 **Git Credential Manager** 권한 해제
- Chrome에서 github.com, claude.ai 로그아웃 후, 인터넷 사용 기록 삭제(쿠키 및 사이트 데이터). 프로토타입의 훈련 기록(`localStorage`)도 이때 지워진다.
- Windows `자격 증명 관리자`에 GitHub 항목이 남았으면 삭제(`credentialStore none`이면 보통 없다)

**④ 지우지 않는 것**
- 이 작업과 무관한 다른 프로그램의 폴더와 파일
- 비공개 자료(선수 CSV 등)는 개인 저장소에 백업한 것을 확인한 뒤 직접 지운다

## 8. 복구 시험 (한 번은 꼭)

```powershell
cd $env:USERPROFILE\Documents
git clone https://github.com/alljj2929/memorysports_bigdata.git restore-test
```

`restore-test`의 `index.html`을 열어 방금 작업한 기능이 있는지 본다. 없으면 백업이 안 된 것이다.

### 8-1. 대화 기록 복원 시험 (아직 확인 안 된 방법)

1. 저장소를 4번처럼 **같은 경로**에 clone한다.
2. 7-2의 zip을 풀어, 안의 폴더를 `$env:USERPROFILE\.claude\projects\` 아래에 같은 이름으로 둔다.
3. 저장소 폴더에서 `claude --resume`을 실행해 예전 대화가 목록에 보이는지 확인한다.
4. 결과를 10번 확인 기록에 적는다. 안 되면 7-2의 읽기용 Markdown 백업을 본다.

## 9. 막힐 때

| 증상 | 할 일 |
|---|---|
| `git`을 찾을 수 없음 | 2번을 다시 실행. 압축을 푼 경로 확인 |
| `claude`를 찾을 수 없음 | 2번을 다시 실행. `$env:USERPROFILE\.local\bin\claude.exe`가 있는지 확인 |
| `irm`을 인식할 수 없음 | CMD가 아니라 PowerShell에서 실행 |
| push 때 `could not read Username` | Claude Code 안에서는 로그인 창을 못 띄운다. 직접 PowerShell에서 `git push origin master`를 실행한다 |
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
| 7-1 GitHub 정리 | | | |
| 7-2 대화 백업 | | | |
| 7-3 claude.ai 갱신 | | | |
| 7-5 흔적 지우기 | | | |
| 8 복구 시험 | | | |
| 8-1 대화 복원 | | | |

## 참고

- Claude Code 설치: https://code.claude.com/docs/en/setup
- Git for Windows: https://git-scm.com/install/windows
