# v3 구조와 로딩 시점

로컬 마켓플레이스에서 플러그인 경로를 v3로 지정하는 경우 배포 단위는 [v3](../v3/README.md)다. 루트의 docs와 evals는 버전을 가로질러 참고한다.

| 시점 | 읽는 곳 | 책임 |
| --- | --- | --- |
| 세션 시작 | [hooks.json](../v3/hooks/hooks.json) → [start.mjs](../v3/hooks/start.mjs) | core 본문과 설치된 플레이북 폴더 경로를 전달한다. |
| 요청 분류 | [core.md](../v3/skills/taeng-mode/core.md) | 주 절차를 고른다. 단순 질의와 기계적 변경은 목록을 생략할 수 있다. |
| 여러 단계 실행 | [작업 목록 규칙](../v3/skills/taeng-mode/rules/task-list.md) | 플레이북 단계를 등록하고 생략·차단·완료를 구분한다. |
| 구조적 결정 | [architect](../v3/skills/architect/SKILL.md) | 관련된 설계 원칙만 골라 사용한다. |
| 변경 마무리 | [리뷰](review.md), [검증](verification.md) | 최종 변경을 검토하고 목표별 증거를 정리한다. |

## 두 가지 진입 경로

기능 개발에서는 [feature.md](../v3/skills/taeng-mode/playbooks/feature.md)의 검토 단계가 core를 가리킨다. 영향이 크거나 정확성이 불확실하면 심층 리뷰로 이어진다. 사용자가 `/taeng-stack:review`를 호출하면 [직접 호출용 스킬](../v3/skills/review/SKILL.md)이 같은 리뷰 플레이북을 읽도록 지시한다.

SessionStart는 지침을 전달한다. 파일을 실제로 읽었는지, 검토를 끝냈는지는 [구조 테스트](../v3/stack.test.mjs)만으로 알 수 없다. [리뷰 실험](../evals/results/v3/review.md)에서 그 차이를 볼 수 있다.
