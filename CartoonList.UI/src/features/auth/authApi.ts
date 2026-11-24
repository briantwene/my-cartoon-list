import { ApiError } from "../../utils/ApiError";
import type { IdentityValidationProblem, UserInfoResponse } from "./types";

type UserDetails = {
    email: string;
    password: string;
};

export async function register(details: UserDetails): Promise<void> {
    const url = new URL("http://localhost:5068/api/auth/register");

    const request = new Request(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(details),
        credentials: "include"
    });

    const response = await fetch(request);

    if (!response.ok) {

        if (response.status === 400) {
            const errorData: IdentityValidationProblem = await response.json();

            throw new ApiError(response.status, errorData.errors);
        }

        throw new ApiError(response.status)
    }
}



export async function login(details: UserDetails): Promise<void> {
    const url = new URL("http://localhost:5068/api/auth/login");

    url.searchParams.set("useCookies", "true");

    const request = new Request(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(details),
        credentials: "include"
    });

    const response = await fetch(request);

    if (!response.ok) {
        throw new Error(`Login failed: ${response.status}`);
    }
}

export async function createAntiForgeryToken(): Promise<string> {


    const url = new URL("http://localhost:5068/api/auth/antiforgery-token")

    const response = await fetch(url, {
        credentials: "include"
    })

    if (!response.ok) {
        throw new Error(`Token Request failed: ${response.status}`);
    }

    const data: { token: string } = await response.json();
    return data.token;


}


export async function logout() {
    const url = new URL("http://localhost:5068/api/auth/logout")

    const xsrfToken = await createAntiForgeryToken();
    const request = new Request(url, {
        method: "POST",
        headers: {
            "X-XSRF-TOKEN": xsrfToken
        },
        credentials: "include"
    });

    const response = await fetch(request);

    if (!response.ok) {
        throw new Error(`Logout failed: ${response.status}`);
    }

}


export async function getCurrentUser(): Promise<UserInfoResponse | null> {

    const url = new URL("http://localhost:5068/api/auth/manage/info")

    const response = await fetch(url, {
        credentials: "include"
    })

    if (response.status === 401) {
        return null;
    }

    if (!response.ok) {
        throw new Error(`Session check failed ${response.status}`)
    }

    return response.json();
}
