# 네 가지 설계 원칙

메모를 저장하는 기능 하나에도 서로 다른 설계 질문이 생긴다. 아래 예시는 [pstack](references.md)의 원칙을 v3에서 언제 꺼내 쓰는지 보여 준다.

| 질문 | 적용 예 |
| --- | --- |
| [도메인 모델링](../v3/skills/taeng-mode/principles/model-the-domain.md) | 저장 중과 저장 실패가 동시에 참일 수 없다면 하나의 상태로 표현한다. 직전 성공 시각처럼 독립적인 값은 분리한다. |
| [시스템 경계](../v3/skills/taeng-mode/principles/boundary-discipline.md) | 저장소에서 읽은 값을 앱 내부의 메모로 바꾸는 지점에서 검증한다. 소비자가 같은 파싱을 반복할 필요가 줄어든다. |
| [타입 시스템](../v3/skills/taeng-mode/principles/type-system-discipline.md) | 실패 상태에서만 오류 내용을 읽을 수 있도록 타입을 좁힌다. 외부 응답을 타입 단언만으로 신뢰하지 않는다. |
| [멱등성](../v3/skills/taeng-mode/principles/make-operations-idempotent.md) | 같은 저장 동작의 재시도와 다음 편집의 저장을 구분한다. 제목이 같아도 별개의 저장 요청일 수 있다. |

한 프로세스 안에서 중복 호출을 합치는 방법은 재시작 뒤에도 저장을 한 번만 보장하는지 설명하지 못한다. 보장 범위를 판단할 때는 실제 저장소와 호출 계약을 함께 본다.
