export type UserInfoResponse = {
    email: string;
    isEmailConfirmed: boolean;
}

export type IdentityValidationProblem = {
    type: string;
    title: string;
    status: number;
    errors: Record<string, string[]>
}