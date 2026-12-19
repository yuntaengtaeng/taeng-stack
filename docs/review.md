# 코드 리뷰를 설계한 이유

리뷰가 끝났는데 새 방어 코드만 늘거나, 같은 지적이 다음 라운드에 이름만 바꿔 돌아오는 일을 줄이고 싶었다. 채택 기준은 사용자가 겪을 수 있는 계약 위반을 설명할 수 있는가다. 실행 절차는 [v3 변경 리뷰](../v3/skills/taeng-mode/playbooks/review.md)에 둔다.

## 반례를 찾고 지적을 걸러내기

[pstack Interrogate](https://github.com/cursor/plugins/blob/main/pstack/skills/interrogate/SKILL.md)는 변경을 깨뜨리는 시도를 하고 실행으로 입증된 지적을 남긴다. [GitHub의 Copilot 설명](https://docs.github.com/en/copilot/responsible-use/code-review)은 코드를 오해해 존재하지 않는 문제를 지적할 수 있음을 명시한다.

taeng-stack에서는 먼저 실제 호출자와 입력이 문제 경로에 도달하는지 본다. 예를 들어 검색 요청 A, B를 보낸 뒤 B, A 순으로 응답하면 오래된 A가 화면을 덮을 수 있다. 요청을 직렬화하는 상위 계층이 있다면 그 전제부터 확인한다.

| 상황 | 판단 |
| --- | --- |
| 실제로 화면이 이전 결과로 돌아갔다 | Confirmed. 실행 조건과 관찰을 남긴다. |
| 명시적 계약에 어긋나는 경로와 반례를 코드로 입증했지만 실행할 수 없다 | Confirmed 중 계약 위반·실행 미확인으로 구분한다. |
| 도달 경로와 피해는 구체적이나 환경이나 타이밍을 확인할 수 없다 | Risk. 판별에 필요한 관찰을 남긴다. |
| 상위 계약이 이미 해당 경로를 차단한다 | Dropped. 가정만으로 기본값이나 방어 분기를 더하지 않는다. |

이 세 분류는 taeng-stack의 선택이다. 외부 입력은 정적 타입만으로 검증을 대신할 수 없다는 점도 함께 고려했다.

## 재리뷰를 끝낼 수 있게 하기

[Claude Code 팀의 회고](https://claude.dev/blog/solving-code-review-at-anthropic/)에는 한 CLI PR에서 밤사이 리뷰와 수정이 50회를 넘긴 사례가 나온다. 팀은 세 라운드 뒤 접근을 재고하도록 하고, 초기 검토 이후에는 새 변경에 집중했다. 한 사례의 횟수를 모든 프로젝트에 적용할 근거로 삼지는 않았다.

[PR-Agent의 증분 처리 코드](https://github.com/The-PR-Agent/pr-agent/blob/main/pr_agent/git_providers/github_provider.py)와 [CodeRabbit의 증분 리뷰 개념](https://docs.coderabbit.ai/reference/glossary)도 참고했다. 우리는 같은 원인은 한 건으로 묶고, 재검토는 이전 지적과 이후 변경이 닿는 범위에 집중한다. 기각 근거였던 가드가 삭제되면 다시 제기할 수 있다. 이번에 살펴보지 않은 항목은 해결됐다고 판단할 수 없다.

## 수정 권한과 검증 권한

[Alibaba Open Code Review](https://github.com/alibaba/open-code-review/blob/main/skills/open-code-review/SKILL.md)는 리뷰와 요청에 따른 수정 기능을 제공한다. [MetaMateCR 연구](https://arxiv.org/abs/2507.13499)에서 AI 패치를 노출한 한 실험은 리뷰 시간이 5% 넘게 증가했다. 이 결과만으로 모든 수정 예시를 금지할 근거는 부족하다.

taeng-stack에서 리뷰만 요청받으면 사용자 파일은 그대로 두고 판단 근거를 전달한다. 임시 재현 환경에서는 검토 중인 미커밋 변경도 반영됐는지 확인한다. 워크트리를 하나 더 만들어도 서버와 데이터베이스까지 격리되지는 않는다.

[토스 프론트엔드 챕터 글](https://toss.tech/article/toss-frontend-chapter)은 설계 토론과 지식 공유에 대한 사람의 리뷰 사례다. 이 글에서 자동 리뷰 에이전트의 동작이나 성능을 추론하지 않았다.

## 남아 있는 질문

[기존 실험](../evals/results/v3/review.md)에서 중복 청구 과제 네 세션 모두 심층 리뷰 파일을 열지 않았다. 파일 열람과 결함 발견은 별개이므로 [검색 시나리오](../evals/scenarios/review.md)에서는 둘을 따로 관찰한다.
