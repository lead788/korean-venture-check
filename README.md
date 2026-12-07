# korean-venture-check — 벤처기업 확인 (Korean venture company verification)

[![npm](https://img.shields.io/npm/v/korean-venture-check.svg)](https://www.npmjs.com/package/korean-venture-check) [![license](https://img.shields.io/npm/l/korean-venture-check.svg)](LICENSE)

**사업자번호로 벤처기업 인증 여부를 확인하는 Node.js 라이브러리.** Check whether a Korean company holds venture company certification.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

## 30초 시작

```bash
npm install korean-venture-check
```

```js
const { checkVentureCompany } = require('korean-venture-check');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await checkVentureCompany({ biz_no: 'sample-biz_no' });
console.log(result.data);
```

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-venture-check)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await checkVentureCompany({ biz_no: 'sample-biz_no' }, { test: true });
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `checkVentureCompany()` | 벤처기업 확인 | 40P |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `checkVentureCompany(input, options?)` — 벤처기업 확인

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `biz_no` | string | 필수 | 사업자등록번호 숫자 10자리입니다. 하이픈 없이 보냅니다. `123-45-67890`처럼 하이픈을 넣으면 길이가 10자가 아니어서 입력 오류가 됩니다. 앞자리 0도 그대로 문자열로 보냅니다. 예: `1234567890`. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 자주 묻는 질문

**벤처 인증 기간도 확인되나요?**

응답에 인증 유효 기간 관련 항목이 포함됩니다. 응답 예시는 개발가이드를 확인하세요.

**조회가 실패하면 요금이 나가나요?**

오류 응답은 요금이 차감되지 않습니다.

**먼저 요금 없이 확인할 수 있나요?**

`{ test: true }` 옵션으로 요금 없는 고정 응답을 받아 연동을 확인할 수 있습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-biz-detail | [npm](https://www.npmjs.com/package/korean-biz-detail) | [GitHub](https://github.com/lead788/korean-biz-detail) |
| korean-corp-finance | [npm](https://www.npmjs.com/package/korean-corp-finance) | [GitHub](https://github.com/lead788/korean-corp-finance) |

## 링크

- [개발가이드](https://apick.app/dev_guide/venture_biz_info?utm_source=github&utm_medium=lib&utm_campaign=korean-venture-check)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-venture-check)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
