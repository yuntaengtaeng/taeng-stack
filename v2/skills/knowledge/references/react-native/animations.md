# React Native 애니메이션 — Reanimated 전환 중 프레임 저하

## 언제 참고하는가

시트를 드래그하거나 여러 카드를 움직일 때 끊긴다.

## 먼저 확인할 것

같은 기기의 릴리스 빌드에서 JS와 UI 프레임을 나눠 본다. 매 프레임 React 상태 갱신, 레이아웃 재계산, JS 호출이 있는지 찾는다.

## 적용 방법과 트레이드오프

- 시각적으로만 이동하면 `transform`, 투명도는 `opacity`를 우선 비교한다. 주변 요소가 실제 공간을 비워야 한다면 레이아웃 변경을 유지한다.
- 연속 값은 shared value로 처리하고 완료처럼 의미 있는 순간에 JS로 전달한다. UI 스레드에서도 무거운 계산은 프레임을 늦춘다.

## 검증 방법

전환 중 터치 위치, 취소 후 최종 상태, 프레임 저하를 비교한다. 설치한 Reanimated 버전과 기기 주사율을 기록한다.

## 근거와 미검증 범위

[Reanimated 성능 가이드](https://docs.swmansion.com/react-native-reanimated/docs/guides/performance/) 기반의 진단 가이드다. 실제 앱에서의 효과는 미측정이다.
