## 프로젝트 개요
## 이런 하네스가 있으면 다음번에 프롬프트를 얘기하지 않아도 이걸 항상 확인해서 좋음
tsx로 실행하는 TypeScript 기반 콘솔 TODO 애플리케이션.


## 기술 스택
- TypeScript (strict 모드)
- 실행: tsx
- 외부 DB 사용 금지. data/todos.json 파일에 저장한다.


## 코드 스타일
- import만 사용한다. require는 사용하지 않는다.
- any 타입을 사용하지 않는다. 모든 함수는 매개변수와 반환 타입을 명시한다.
- 함수 선언은 화살표 함수로 통일한다.


## 폴더 구조
src/
  types.ts       // 타입 정의
  storage.ts     // 파일 읽기/쓰기
  commands.ts    // add/list/done/remove 로직
  index.ts       // 명령줄 인자 해석 및 실행 진입점


## 동작 규칙
- 존재하지 않는 명령을 입력하면 사용 가능한 명령 목록을 안내한다.
- 파일 읽기/쓰기는 반드시 try/catch로 감싸고, 실패 시 사용자에게 이해할 수 있는 메시지를 출력한다.
- 각 TODO 항목은 고유한 숫자 id를 가진다.
- 작업이 완료되면 반드시 git commit을 진행한다. 

## TUI 확장 규칙
- TUI 라이브러리는 blessed를 사용한다.
- 화면 렌더링과 키 입력 처리
 로직은 src/ui.ts에 둔다.
- 기존 storage.ts, commands.ts의 로직은 재사용하고 중복 구현하지 않는다.
- 키 바인딩:
  - 방향키(위/아래): 항목 이동
  - Space: 완료 상태 토글
  - a: 새 항목 추가 입력창 열기
  - d: 선택한 항목 삭제
  - q: 종료
