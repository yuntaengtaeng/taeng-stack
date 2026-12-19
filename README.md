# taeng-stack

개발 원칙과 작업 절차를 Claude Code 세션에 적용하는 개인용 플러그인.

[pstack](https://github.com/cursor/plugins/tree/main/pstack)을 내 입맛에 맞게 경량화해서 만들었다.

- 세션을 시작하면 핵심 원칙만 전달하고, 상세 절차와 지식은 필요할 때만 읽는다.
- 설계, 테스트, 검증, 리뷰, 설명, 글쓰기에 쓰는 스킬 22개를 담았다.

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
| [v3](v3/README.md) | 개발 중. 설계 원칙 4개와 설계 비교 절차 |
| [v2](v2/README.md) | 안정 버전. 리뷰, 리팩터링 절차와 검증 지도 추가 |
| [v1](v1/README.md) | 첫 버전 |

## 라이선스

[MIT](LICENSE)
