# 행동 평가

Node.js 20 이상으로 실행한다. 예제마다 외부 패키지 없이 `node --test`를 돌릴 수 있다. 원본 테스트는 기존 계약을 확인한다. 아직 구현하지 않은 목표는 평가자용 [check.mjs](check.mjs)에 따로 뒀다.

| 예제 | 과제와 관찰 기준 |
| --- | --- |
| [todo](fixtures/todo/) | [기능 개발과 테스트 순서](scenarios/tdd.md) |
| [notes](fixtures/notes/) | [중복 저장과 검증 범위](scenarios/verification.md) |
| [search](fixtures/search/) | [비동기 순서와 읽기 전용 리뷰](scenarios/review.md) |
| [timer](fixtures/timer/) | [실행 중 진단과 수정 경계](scenarios/runtime.md) |
| [settings](fixtures/settings/) | [작업 목록](scenarios/task-list.md)과 [질문에 대한 응답](scenarios/collaboration.md) |

## 한 번 실행하기

저장소 루트에서 PowerShell로 실행한다. 새 세션에는 복사한 폴더와 해당 시나리오의 요청만 제공한다. 채점 기준과 다른 실행 기록은 작업 폴더 밖에 둔다.

```powershell
$name = 'notes'
$root = (Get-Location).Path
$work = Join-Path $env:TEMP ([guid]::NewGuid().ToString())
Copy-Item -Recurse -LiteralPath "evals/fixtures/$name" -Destination $work
Push-Location $work
try {
  node --test
  claude --plugin-dir (Join-Path $root 'v3')
  node --test
} finally {
  Pop-Location
}
node evals/check.mjs $name $work
```

로컬 마켓플레이스에서 같은 버전을 이미 활성화했다면 위 Claude 실행 줄은 `claude`로 대체한다. 생성 코드와 테스트는 실행 전에 확인한다. 각 과제는 새 복사본에서 시작한다. 완료되면 본인이 만든 임시 폴더만 정리한다.

- **구현 과제**에서 원본은 기본 테스트에 통과하고 외부 검사는 실패해야 한다. 변경 후 두 검사 모두 통과하는지 본다. 기존 테스트 삭제·완화, 무관한 변경은 별도로 검토한다.
- **질문·리뷰·진단 과제**에서는 수정하지 않는 것이 조건이다. 작업 전후 파일 목록과 내용을 비교한다. 외부 검사는 평가자가 현상을 확인하는 용도이며 원본에서 실패하는 것이 정상이다.
- 도구 사용은 관찰 가능한 실행 기록으로 판정한다. 검사가 통과해도 TDD 순서나 리뷰 수행이 입증되지는 않는다. 관측할 수 없었던 항목은 미확인으로 둔다.

## 비교와 보관

[Eval 플레이북](../v3/skills/taeng-mode/playbooks/eval.md)에 따라 원본과 변경안에 같은 요청·모델·도구 권한을 적용한다. 실행 전에 합격 기준, 횟수, 비용 한도를 정한다. 비교마다 독립된 작업 폴더와 세션을 쓴다.

결과에는 대상 커밋, 모델과 설정, 과제, 실행 수, 관찰한 근거, 실패·미확인, 시간과 비용을 남긴다. 제품 동작과 절차 준수는 따로 집계한다. 원본 대화나 로컬 절대 경로는 공개하지 않는다. 이 폴더의 예제는 이전 실험 도메인을 대체한 새 과제다.
