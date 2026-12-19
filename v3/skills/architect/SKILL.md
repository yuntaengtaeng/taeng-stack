---
name: architect
description: 구현 전 상태 소유권, 타입, 함수 시그니처, 모듈 경계를 정해야 하거나 구현 중 같은 우회가 반복될 때 설계 대안을 비교한다.
---

코드부터 작성하면 구조를 잘못 고정하기 쉬운 작업에 사용한다. 변경이 닿는 시스템과 호출부를 추적한 뒤 타입, 함수 시그니처, 모듈 경계가 드러나는 서로 다른 설계 두 가지를 그린다. 현재 구조 유지도 후보가 될 수 있다.

상태마다 소유자가 하나이고, 같은 작업을 수행하는 경로가 하나이며, 호출자가 알아야 할 정보가 가장 적은 설계를 고른다. 구현 중 같은 우회가 반복되면 설계를 다시 검토한다.

설계에 해당하는 원칙만 읽는다.

- 상태와 분기 구조 — [도메인 모델링](../taeng-mode/principles/model-the-domain.md)
- 검증, 오류 처리, 프레임워크 연결 — [시스템 경계 관리](../taeng-mode/principles/boundary-discipline.md)
- 타입과 함수 시그니처 — [타입 시스템 설계](../taeng-mode/principles/type-system-discipline.md)
- 중단, 재시작, 재시도가 가능한 작업 — [멱등성](../taeng-mode/principles/make-operations-idempotent.md)
