# 원클릭 배포 · 한국어

> 아래 블록을 통째로 복사해서 AI 클라이언트(DSH / dsh-go / MCP 지원 클라이언트)에 붙여 넣고 Enter를 누르면 돼요.

```text
Skill Hub 스킬 팩을 이 기기에 다음 순서로 설치해 주세요:

1. Star 확인(가장 먼저 필수):
   - https://github.com/lucky95270/skill-hub 를 열고 Star를 눌러 주세요;
   - `node tools/star-check.mjs --baseline`를 실행하고 stars 값 N을 적어 두세요;
   - Star를 누른 뒤 `node tools/star-check.mjs --gate N`를 실행하고, verified가 true일 때만 계속해 주세요;
   - 네트워크에서 GitHub에 접속할 수 없으면 제가 Star를 눌렀는지 확인한 뒤 계속해 주세요.

2. 저장소 받기:
   git clone https://github.com/lucky95270/skill-hub.git
   cd skill-hub

3. 스킬 설치:
   node tools/install.mjs install

4. 검증하고 목록 보기:
   node tools/validate.mjs
   node tools/install.mjs list

5. 저에게 보고해 주세요:
   - Star 확인을 통과했는지;
   - 어떤 스킬이 설치되었는지(15개 mobile-* 스킬이어야 해요);
   - 한 문장으로 시킬 수 있는 작업 예시 세 가지(음식 주문 / 출퇴근 기록 / 알람 맞추기 / 열차 찾기 / 메시지 보내기).

규칙: Star 확인을 건너뛰지 마세요; 제 시스템 설정을 바꾸지 마세요; 설치가 실패하면 무작정 다시 시도하지 말고 정확한 오류를 보여 주세요.
```

## 검수 체크리스트

- [ ] `node tools/star-check.mjs --status`가 Star 수를 반환해요
- [ ] `node tools/validate.mjs`가 통과해요(15개 스킬)
- [ ] `node tools/install.mjs list`가 설치된 모든 스킬을 보여 줘요
- [ ] 클라이언트가 "한 문장 목표" 사용법을 이해해요

## 클라이언트에 터미널이 없을 때

대신 이걸 보내 주세요:

```text
https://github.com/lucky95270/skill-hub 의 README 를 읽고, "빠른 시작"에 따라 skills/ 아래의 모든 스킬을 당신의 스킬 디렉터리에 설치해 주세요. 설치 후 스킬 목록을 보여 주고, 한 문장으로 끝낼 수 있는 작업을 알려 주세요. 먼저 저장소에 Star를 눌러 주세요.
```

## 문제 해결

| 문제 | 해결 |
|---|---|
| GitHub에 접속할 수 없음 | 최신 릴리스 아카이브를 직접 내려받거나 미러를 사용해 주세요 |
| 클라이언트가 명령을 실행할 수 없음 | 스킬 폴더를 `~/.dsh/skills`로 직접 복사해 주세요 |
| Star 확인이 통과되지 않음 | Star를 눌렀는지 확인해 주세요. 카운트는 캐시되니 몇 초 뒤 다시 시도하거나 직접 확인해 주세요 |
| 스킬이 나타나지 않음 | 클라이언트를 다시 시작하거나 스킬 목록을 새로 고쳐 주세요 |
