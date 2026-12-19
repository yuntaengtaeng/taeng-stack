# 참고 자료와 적용 범위

본문에서 외부 사례와 taeng-stack의 설계 결정을 구분한다. GitHub의 main 링크는 이후 변경될 수 있다.

## 구조와 설계

- [pstack 전체 구성](https://github.com/cursor/plugins/tree/main/pstack)과 [poteto-mode](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/SKILL.md)에서 작업 선택과 플레이북 단계 관리 방식을 참고했다. [설계 결정 기록](decisions.md)에 생략한 의존성을 적었다.
- [pstack 플레이북](https://github.com/cursor/plugins/tree/main/pstack/skills/poteto-mode/playbooks)을 참고한 v3 절차와 번역 범위는 [버전 안내](../v3/README.md)에 정리했다. 저작권 표기는 [라이선스](../LICENSE)에 있다.
- [타입 시스템 원칙](https://github.com/cursor/plugins/blob/main/pstack/skills/principle-type-system-discipline/SKILL.md)을 포함한 [네 가지 설계 질문](principles.md)을 실제 예제에 연결했다.

## 검토와 검증

- [리뷰 배경과 출처](review.md)에 pstack, Anthropic, GitHub, Meta, Alibaba, PR-Agent, CodeRabbit, 토스 자료를 주제별로 연결했다.
- [Anthropic의 에이전트 평가 설명](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)은 실행 기록과 실제 결과를 구분하는 데 유용하다. [평가 안내](../evals/README.md)에 관찰 기준을 적었다.
- [Claude Code 스킬 문서](https://code.claude.com/docs/en/skills)는 직접 호출과 자동 선택, 프롬프트 진단을 확인할 때 참고한다. [플러그인 참조](https://code.claude.com/docs/en/plugins-reference)는 설치 구조와 정적 검사의 기준이다.
- 프레임워크별 진단 자료의 출처와 적용 조건은 [knowledge 자료](../v3/skills/knowledge/references/)의 각 파일에서 관리한다.
