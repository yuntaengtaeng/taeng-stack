# React Native 모노레포 — 네이티브 모듈 중복과 Expo Autolinking 버전 충돌

## 언제 참고하는가

패키지 업데이트 뒤 JS에서는 import되지만 기기에서 모듈이 없거나 메서드를 찾지 못한다.

## 먼저 확인할 것

앱 기준으로 `pnpm why <패키지>`와 `npx expo-modules-autolinking verify` 결과를 대조한다. Metro가 읽는 사본과 빌드에 연결된 네이티브 모듈의 경로와 버전을 비교한다.

## 적용 방법과 트레이드오프

- 중복을 유입한 의존성의 지원 범위를 확인한다. 호스트 앱이 제공해야 하는 모듈이면 공유 라이브러리의 peerDependencies를 검토한다. 강제 버전 고정은 호환성 문제를 숨길 수 있다.
- 네이티브 구성이 바뀌면 앱을 다시 빌드한다. 기존 바이너리에서 JS만 새로고침해도 연결된 모듈은 바뀌지 않는다.

## 검증 방법

영향받는 앱별로 중복 경고를 다시 확인하고 iOS와 Android에서 모듈을 실제 호출한다. 한쪽만 확인했다면 플랫폼을 명시한다.

## 근거와 미검증 범위

[Expo Autolinking](https://docs.expo.dev/modules/autolinking/) 기반의 진단 가이드다. 실제 앱에서의 효과는 미측정이다.
