# taeng-stack

개발 원칙과 작업 절차를 Claude Code 세션에 적용하는 개인용 플러그인.

[pstack](https://github.com/cursor/plugins/tree/main/pstack)을 내 입맛에 맞게 경량화해서 만들었다.

- 세션을 시작하면 핵심 원칙만 전달하고, 상세 절차와 지식은 필요할 때만 읽는다.
- 안정 버전 v2에는 스킬 22개, 개발 중인 v3에는 스킬 23개와 플레이북 15개가 있다.

## 시작

Node.js 20 이상과 Claude Code가 필요하다.

```sh
git clone https://github.com/yuntaengtaeng/taeng-stack.git
claude --plugin-dir ./taeng-stack/v2
```

새 세션에서 `/taeng-stack:taeng-help`를 실행하면 스킬과 호출 예시를 안내한다.

## 버전

| 폴더 | 내용 |
| --- | --- |
| [v3](v3/README.md) | 개발 중. 설계 원칙 4개, 작업 목록과 직접 호출 리뷰 추가 |
| [v2](v2/README.md) | 안정 버전. 리뷰, 리팩터링 절차와 검증 지도 추가 |
| [v1](v1/README.md) | 첫 버전 |

## 설계와 평가

- [개발·협업 철학](docs/philosophy.md) · [구조와 로딩 시점](docs/architecture.md) · [설계 원칙](docs/principles.md)
- [코드 리뷰의 배경](docs/review.md) · [검증과 증거](docs/verification.md) · [결정 기록](docs/decisions.md) · [참고 자료](docs/references.md)
- [독립 예제 5개와 행동 평가 방법](evals/README.md) · [핵심 원칙 비교](evals/results/v3/core.md) · [TODO 비교](evals/results/v3/task-list.md) · [리뷰 실험](evals/results/v3/review.md) · [프롬프트 진단](evals/results/v3/prompt-audit.md)

## 라이선스

[MIT](LICENSE)
