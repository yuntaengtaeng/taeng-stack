# taeng-stack v3 (개발 중)

개발 원칙과 협업 원칙을 세션에 적용하고, 요청에 맞는 절차와 지식만 읽는 Claude Code 플러그인이다.

## 시작

Node.js 20 이상과 Claude Code가 필요하다. 작업할 프로젝트에서 이 폴더의 실제 경로를 지정해 실행한다.

```sh
claude --plugin-dir "<taeng-stack 경로>/v3"
```

새 세션에서 `/taeng-stack:taeng-help`를 실행한다. 별도 전역 설정은 필요 없다.

세션이 시작되면 훅이 [핵심 원칙](skills/taeng-mode/core.md)과 절차 폴더의 경로만 전달한다. 상세 절차는 [playbooks](skills/taeng-mode/playbooks/)에 있다. 작업마다 주 절차 하나를 고르고 필요할 때 실험이나 심층 리뷰를 더한다. 프로젝트의 권한과 필수 검증은 그대로 따른다.

## v2에서 달라진 점

[pstack 원본](https://github.com/cursor/plugins/tree/main/pstack/skills/poteto-mode/playbooks)을 한국어로 옮긴 절차 8개를 추가했다. 모델 지정, 위임, 커밋과 PR 생성은 필수 단계에서 뺐다. 플레이북을 선택하면 실행 전에 단계를 작업 목록에 옮기고 [관리 규칙](skills/taeng-mode/rules/task-list.md)을 따른다. 단순 질의와 기계적 변경은 생략한다.

- [코드 조사](skills/taeng-mode/playbooks/investigation.md)는 동작과 배경을 추적한다. [실행 중 진단](skills/taeng-mode/playbooks/runtime-forensics.md)은 직접 계측하고, [기록 분석](skills/taeng-mode/playbooks/trace-forensics.md)은 이미 수집한 자료를 분석한다.
- [화면 일치 검증](skills/taeng-mode/playbooks/visual-parity.md)은 확정된 기준과 픽셀 차이를 비교한다. [반복 최적화](skills/taeng-mode/playbooks/hillclimb.md)는 한 지표를 목표까지 개선한다.
- [스킬 작성](skills/taeng-mode/playbooks/authoring-a-skill.md)은 호출 범위와 참조를 점검한다. [행동 평가](skills/taeng-mode/playbooks/eval.md)는 원본과 변경안을 같은 과제로 비교한다.
- [단계별 계획](skills/taeng-mode/playbooks/multi-phase-plan.md)은 단계 간 의존 관계와 검증 기준을 정한다.

코드를 변경하면 완료 전에 [최종 변경분을 직접 검토](skills/taeng-mode/core.md#변경-검토)한다. 정확성이 불확실하거나 실패의 영향이 크면 [심층 리뷰](skills/taeng-mode/playbooks/review.md)를 거쳐 검증한다. 예를 들어 결제 버튼의 문구만 고치면 간단히 확인하고, 중복 결제를 막는 조건을 바꾸면 재시도 경로까지 살핀다. 리뷰만 요청한 경우에는 파일을 수정하지 않는다.

[architect](skills/architect/SKILL.md)는 타입과 호출 방식, 모듈 경계를 구현 전에 비교한다. 설계, 구현, 리뷰에서는 [도메인 모델링](skills/taeng-mode/principles/model-the-domain.md), [시스템 경계 관리](skills/taeng-mode/principles/boundary-discipline.md), [타입 시스템 설계](skills/taeng-mode/principles/type-system-discipline.md), [멱등성](skills/taeng-mode/principles/make-operations-idempotent.md) 중 관련된 원칙만 읽는다. 세션 시작 시에는 적용 조건과 파일명만 전달한다.

## v2에서 이어받은 기능

- **리뷰 절차 추가:** 코드를 고치지 않고, 실제로 재현한 결함과 확인이 더 필요한 위험을 나눠 보고한다. ([review.md](skills/taeng-mode/playbooks/review.md))
- **리팩터링 절차 추가:** 같은 검사로 전후 동작을 비교하고, 무엇이 읽기 쉬워졌는지 보고한다. ([refactoring.md](skills/taeng-mode/playbooks/refactoring.md))
- **시안 비교:** 조작할 수 있는 시안과 캡처로 비교한다. 의견만 물으면 구현하지 않는다.
- **성공 기준과 증거:** 기능, 결함 수정, 리팩터링은 성공 기준을 먼저 정하고 전후 증거를 남긴다.
- **검증 지도:** [create-verification-skill](skills/create-verification-skill/SKILL.md)로 기능별 검증 방법을 프로젝트에 적어 두고, 적은 대로 한 번 실행해 확인한다.
- **검증 보고서:** verify가 남기는 [보고서](skills/verify/report.md)는 실행마다 새 파일로 만든다. 작은 변경은 답변만으로 충분하다.

## 사용 예시

```text
/taeng-stack:review
/taeng-stack:review src/payment.js에서 결제 재시도 경로를 확인해 줘
/taeng-stack:how frontend 화면 전환 시 데이터가 언제 갱신돼?
/taeng-stack:sharpen 목록 첫 화면이 느린 원인을 조사해 줘
/taeng-stack:knowledge 이미지 로딩 시 빈 화면
/taeng-stack:automate-me 최근 14일
/taeng-stack:create-verification-skill 웹 앱의 검색 결과 화면 검증 지도를 만들고 실행해 줘
/taeng-stack:create-verification-skill 바뀐 검색 경로를 갱신해 줘
```

시안 비교와 리뷰는 명령 없이 요청해도 해당 절차를 따른다.

```text
주문 목록의 탭과 분할 화면을 조작 가능한 시안으로 비교해 줘
현재 diff를 리뷰하고 실제로 재현되는지 확인해 줘
```

## 스킬

"필요시 자동"은 Claude가 상황에 맞으면 스스로 쓰고, "직접 호출"은 명령을 입력할 때만 실행된다.

### 설계, 구현, 검증

- architect — 필요시 자동 또는 직접 · 구현 전 상태 소유권, 타입, 함수 시그니처, 모듈 경계를 정해야 하거나 구현 중 같은 우회가 반복될 때 설계 대안을 비교한다.
- blast-radius — 필요시 자동 또는 직접 · 공개 계약 변경이 소비자에 미치는 영향을 조사한다.
- tdd — 필요시 자동 또는 직접 · 동작을 추가하거나 결함을 고칠 때 공개 경계에서 테스트부터 작성한다.
- benchmark-checklist — 필요시 자동 또는 직접 · 성능을 측정하거나 수치를 비교·해석할 때 측정 조건, 결과의 신뢰성과 실제 사용자 영향을 점검한다.
- create-verification-skill — 직접 호출 · 기능별 검증 지도를 만들거나 갱신한다.
- review — 직접 호출 · 범위를 생략하면 새 파일을 포함한 현재 미커밋 변경 전체를 검토하고 수정 없이 보고한다.
- verify — 필요시 자동 또는 직접 · 변경 후 기대와 실제 결과를 대조하고 증거와 미검증 범위를 보고한다.

### 조사, 설명

- how — 직접 호출 · 직군에 맞춰 실제 동작을 설명한다.
- why — 직접 호출 · 과거 결정의 배경을 기록에서 확인한다.
- teach — 직접 호출 · 개념과 실제 구현을 연결해 설명한다.
- bro — 직접 호출 · 직전 답변을 쉽게 풀어 설명한다.

### 요청 다듬기

- in-your-own-words — 직접 호출 · 요청을 이해한 말로 되짚는다.
- sharpen — 직접 호출 · 범위를 유지하며 요청의 깊이를 더한다.
- reframe — 직접 호출 · 문제를 전문 용어와 실제 사례로 다시 정의한다.

### 글과 문서

- plain-writing — 직접 호출 · 기존 문장을 자연스럽고 간결하게 고친다.
- technical-writing — 직접 호출 · 기술 문서와 변경 설명을 작성한다.
- no-prose — 직접 호출 · 중복 지침과 문서 유지 비용을 점검한다.

### 경험과 선호

- knowledge — 필요시 자동 또는 직접 · 문제 진단 시 프로젝트별 지식과 프레임워크별 진단 자료에서 현재 증상과 기술 환경에 맞는 것만 조회한다.
- reflect — 직접 호출 · 완료한 작업에서 남길 경험을 고른다.
- correct — 직접 호출 · 반복된 실수의 재발 방지책을 제안한다.
- automate-me — 직접 호출 · 명시한 프로젝트 대화에서 선호 후보의 빈도를 로컬로 집계한다.

### 안내

- taeng-help — 직접 호출 · 사용 가능한 스킬과 호출 예시를 안내한다.
- taeng-mode — 직접 호출 · 개발과 협업 원칙 및 작업 절차를 다시 확인한다.

## 지식 자료

[references](skills/knowledge/references/)에 Next.js, React, React Native 진단 가이드가 있다. 공개 문서를 바탕으로 썼으며 실제 앱에서 효과를 측정한 결과는 아니다.

직접 검증한 경험은 같은 폴더에 주제별로 추가하고, 프로젝트 전용 자료는 해당 저장소에 둔다.

## 대화 기록 집계

automate-me가 쓰는 스크립트는 직접 실행할 수도 있다. 일수를 생략하면 30일이다.

```sh
node skills/automate-me/scripts/extract.mjs <프로젝트 절대 경로> <기록 폴더> [일수]
```

- 지정한 폴더 바로 아래의 JSONL에서 작업 경로가 정확히 일치하는 사용자 메시지만 센다.
- 로컬에서만 실행되며 대화 원문과 프로젝트 경로는 출력하지 않는다.
- 결과는 키워드가 나온 세션 수다. 실제 선호인지는 사용자가 확인한다.
- 기록 보존 기간에 따라 실제 집계 범위가 더 짧을 수 있다.

## Codex에서 쓰기

[핵심 원칙](skills/taeng-mode/core.md)과 필요한 스킬의 SKILL.md를 읽도록 요청한다. 훅, 모델 지정, 명령 형식은 Claude Code 전용이라 적용되지 않는다.

## 검사

이 폴더에서 실행한다.

```sh
node --test
claude plugin validate --strict .
```
