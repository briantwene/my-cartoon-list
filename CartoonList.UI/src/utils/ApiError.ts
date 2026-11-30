export class ApiError extends Error {
  public readonly status: number;
  public readonly validationErrors?: Record<string, string[]>;

  constructor(
    status: number,
    message?: string,
    validationErrors?: Record<string, string[]>
  ) {
    super(message ?? `API request failed: ${status}`);
    this.name = "ApiError";
    this.status = status;
    this.validationErrors = validationErrors;
  }
}
