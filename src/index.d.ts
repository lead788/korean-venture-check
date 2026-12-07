export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface CheckVentureCompanyInput {
	/** 사업자등록번호 숫자 10자리입니다. 하이픈 없이 보냅니다. `123-45-67890`처럼 하이픈을 넣으면 길이가 10자가 아니어서 입력 오류가 됩니다. 앞자리 0도 그대로 문자열로 보냅니다. 예: `1234567890`. */
	biz_no: string;
}
/** 벤처기업 확인 */
export function checkVentureCompany(input: CheckVentureCompanyInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	checkVentureCompany(input: CheckVentureCompanyInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof checkVentureCompany;
export default main;
