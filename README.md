# Starlight Odyssey: Hajun's Quest

하준이 주인공인 영어 우주 모험 게임 (11–12세). RPG와 슈팅을 섞고, 미션 중 미국 6–8학년 수학·과학·영어·미국사·시민/사회·세계사 문제를 풀어 보상을 얻습니다.

## 바로 해 보기

- **파일로 열기:** `www/index.html` 을 브라우저로 엽니다.
- **Linux Mint에 설치:** 이 폴더에서 실행하면 메뉴 > 게임에 아이콘이 생깁니다.

  ```bash
  sudo apt install chromium   # 주소창 없는 앱 창으로 열기 (선택)
  bash install-linux.sh       # 지울 때: bash uninstall-linux.sh
  ```

- **휴대폰에서 같은 와이파이로 테스트:** `python3 -m http.server 8000 -d www` 후 휴대폰에서 `http://<PC IP>:8000`

## 게임 구성 (요약)

- **장르:** 은하 지도 RPG(갈림길 미션 · 정거장 · 승무원 · 레벨/스킬) + 세로 슈팅(자동 사격 · 보스)
- **7개 섹터:** Euler Belt(수학) → Helix Nebula(과학) → Lexicon Station(영어) → Liberty Drift(미국사) → Agora Rings(시민·지리·경제) → Chronos Expanse(세계사) → Null Core(전 과목). 섹터마다 중점 과목 50%, 나머지는 섞어서 출제.
- **문제 → 보상 규칙**
  - Data Cache 정답: 강화 카드 3장 중 선택 (어려운 문제일수록 Rare/Epic 확률 ↑, 빠른 정답 XP ×1.5)
  - 오답: 작은 위로 카드 1장 + 해설 + 몇 문제 뒤 복습 출제 → 복습 정답 시 Redemption 보너스(Rare 이상 보장)
  - 힌트 사용: 보기 2개 제거, 카드 2장 중 선택 / 승무원은 자기 과목에서 미션당 1회 무료 힌트
  - 3연속 정답 Overdrive 충전, 정답 누적·보스·엘리트로 Star Codex(48장) 수집
  - 보스 Encryption Lock: 정답이면 방어막 파괴 + 추가 피해, 오답이면 6초 Overclock 버티기
  - 격추 시 Emergency Reboot 문제: 정답이면 50% 회복 부활
- **난이도 자동 조절:** 과목별 Elo 레이팅. 정답률 약 65%가 되도록 출제, 약 1/6은 도전 문제.
- **문제 은행:** 6과목 직접 작성 문제 731개 + 수학 생성기 51종(무한 변형). 모든 문제에 해설 포함.
- **시간 관리:** 부모가 정하는 근무 시간(20/30/45/60분). 80%에서 예고, 미션이 끝난 뒤 종료 화면(요약 · 다음 이야기 예고 · 1시간 이상 쉬면 Rested 보너스 XP ×1.5). 매일 첫 접속 Daily Supply Drop. 모든 노드 후 자동 저장.
- **부모 리포트:** 과목별 레이팅·학년 추정·정답률, 최근 7일 문제 수, 약한 주제, 최근 오답과 해설.
- **조작:** 화면 드래그 또는 방향키/WASD 이동, 자동 사격. Space/B = Nova Burst, E = Overdrive, 1–4 = 보기 선택, H = 힌트, P/Esc = 일시정지.

## 2026-12 다듬기 (claude/polish-immersion)

- **언어:** 기본은 영어, 시작 화면의 `한국어` 버튼이나 설정 > 언어에서 한국어로 바꿀 수 있습니다(저장됨). 메뉴·이야기·튜토리얼·부모 리포트는 번역, **문제·보기·정답·해설과 코덱스 사실은 영어 그대로**입니다.
- **이야기:** 하준이 엄마의 노래를 잊어 가는 데서 시작해, 섹터마다 이유 있는 사건과 승무원 각자의 사연, Null의 정체(코덱스를 지키던 노바의 쌍둥이 AI ‘에코’)로 이어지는 복선과 반전을 넣었습니다. 섹터마다 한 번 선택(결과가 보상과 엔딩 대사에 반영), 정거장에서 승무원 이야기, 마지막에 에코를 어떻게 할지 고르는 결말.
- **음악(코드로 생성):** 섹터마다 조성·템포·악기·리듬이 다른 테마. 지도(탐험) → 전투 → 보스로 갈수록 드럼·아르페지오·보스 레이어가 겹쳐지고, 문제를 푸는 동안에는 드럼이 빠지고 소리가 부드러워집니다. 이야기 장면의 ‘엄마의 노래’는 조각을 되찾을수록 음이 하나씩 돌아옵니다. 리버브·딜레이, 음악/효과음 볼륨·전체 음소거 저장, 백그라운드에서 멈춤.
- **3D (Three.js, `www/vendor/three.min.js`, 오프라인):** 지도에서 빛을 받아 도는 섹터 행성과 깊이 있는 별·성운, 전투 중 지나가는 행성과 별의 흐름. 지도 하단 `Chart(성도)` 버튼으로 7개 섹터 행성을 3D로 돌리고(드래그) 확대(두 손가락/휠)하며 정보를 볼 수 있습니다. 느린 기기에서는 해상도를 자동으로 낮추고, 그래도 느리면 2D로 돌아갑니다(설정에서 끌 수도 있음).
- **안드로이드:** 뒤로가기(`@capacitor/app`) — 플레이 중 일시정지, 창은 닫기, 시작 화면에서는 앱 종료. 노치(safe-area) 맞춤, 글꼴을 `www/fonts`에 넣어 오프라인에서도 같은 모양.
- 저장 형식(`star-save-v1`)은 그대로이며 예전 저장도 그대로 이어집니다.
- 게임 소개(인트로): 처음 실행 때 한 번 자동 재생(`star-intro-seen` 저장), 언제든 Skip/건너뛰기, 시작 화면 '게임 소개' 버튼과 설정에서 다시 보기. 헌정 문장 → 코덱스와 루멘 조각 → 엄마의 노래(코드 음악, 중간이 빠진 멜로디) → 노래가 돌아옴 → 노는 법(지도→전투→문제→카드).

## GitHub에 올리기 (Linux Mint)

```bash
sudo apt install git gh
gh auth login -s workflow
cd starlight-odyssey
git init -b main && git add . && git commit -m "Starlight Odyssey: Hajun's Quest 첫 버전"
gh repo create starlight-odyssey --public --source=. --push
```

push 하면 자동으로 두 가지가 실행됩니다 (저장소 > Actions 탭에서 확인).

| 작업 | 결과 |
| --- | --- |
| 게임 공개 (`pages.yml`) | `https://<아이디>.github.io/starlight-odyssey/` — 처음 한 번은 Settings > Pages > Source 를 **GitHub Actions** 로 바꾸고 Re-run |
| 안드로이드 테스트 앱 (`android-apk.yml`) | `https://github.com/<아이디>/starlight-odyssey/releases/download/test-build/starlight-odyssey.apk` |

## 앱으로 만들기 (Capacitor 8)

필요: Node.js 22+, Android Studio (안드로이드), Mac + Xcode (iOS)

```bash
npm install
npm run android:add     # android 폴더 생성
npm run sync            # 게임을 고칠 때마다
npm run android:open    # Android Studio에서 실행·서명·AAB 만들기
npm run ios:add && npm run ios:open   # Mac에서만
```

게임 파일을 고친 뒤에는 `www/sw.js` 의 `VERSION` 을 올려야 설치한 사람에게 새 버전이 전달됩니다.

## Play 스토어 출시용 빌드 (AAB)

앱 ID: `com.bluebut11.starlightodyssey` (한 번 출시하면 바꿀 수 없습니다)

1. **서명 키 만들기 (PC에서 한 번만):**

   ```bash
   sudo apt install default-jdk gh && gh auth login
   bash setup-release-key.sh
   ```

   키는 `~/android-keys` 에 저장되고 GitHub Secrets 에 자동 등록됩니다. 이 폴더는 꼭 따로 백업하세요.
2. **AAB 만들기:** GitHub > Actions > **Play 스토어 출시용 AAB 만들기** > Run workflow
3. **올리기:** 실행 기록 > Artifacts 에서 `.aab` 를 내려받아 Play Console > 내부 테스트에 업로드
   (Play App Signing 사용 권장, 버전 코드는 실행 번호로 자동 증가)

새 버전을 낼 때는 `package.json` 의 `version` 을 올리고 2번부터 반복합니다.
