# React 컴포넌트 합성 — boolean props와 variant 조합이 충돌할 때

## 언제 참고하는가

`isPrimary`와 `isDanger`가 동시에 참이면 어떤 버튼이 되어야 할지 모호하다.

## 먼저 확인할 것

실제 호출부에서 허용하는 조합을 적고 하나만 선택할 모드와 독립적으로 바뀌는 상태를 나눈다.

## 적용 방법과 트레이드오프

- 배타적인 값은 `tone="primary"` 또는 `tone="danger"`로 표현한다. 독립적인 `disabled`는 그대로 둔다.
- 구조가 다르면 명시적인 컴포넌트로 나눈다. 호출자가 하위 요소의 순서를 바꿔야 할 때만 합성을 고려한다. 자유로운 조합은 필수 요소를 빠뜨릴 여지도 늘린다.

## 검증 방법

금지한 조합이 타입 검사에서 거부되는지 확인한다. 기존 조합별 접근성 이름과 비활성 상태의 클릭 동작을 비교한다.

## 근거와 미검증 범위

[Vercel Composition Patterns](https://github.com/vercel-labs/agent-skills/tree/main/skills/composition-patterns) 기반의 진단 가이드다. 실제 앱에서의 효과는 미측정이다.
