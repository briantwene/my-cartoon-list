import { data, redirect, type ActionFunctionArgs } from "react-router";
import { login, logout, register } from "./authApi";
import { ApiError } from "../../utils/ApiError";

type LoginError = {
    email?: string
    password?: string
};

type loginActionData = {
    fieldErrors?: LoginError,
    submissionError?: string;
}

type RegisterActionData = {
    fieldErrors?: {
        email?: string[]
        password?: string[]
    },
    submissionError?: string;
}

export async function loginAction({ request }: ActionFunctionArgs) {
    const formData = await request.formData();
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    const fieldErrors: LoginError = {};

    // validation

    if (!email.includes("@")) {
        fieldErrors.email = "Invalid email address";
    }

    if (!password) {
        fieldErrors.password = "Password is required";
    }

    if (Object.keys(fieldErrors).length > 0) {
        const result: loginActionData = { fieldErrors }
        return data(result, { status: 400 });
    }

    // all good make request
    try {
        await login({ email, password });
    } catch {
        const result: loginActionData = { submissionError: "Unable to log in. Please check your credentials." }
        return data(result, { status: 400 })
    }

    return redirect("/my-list");
}


export async function registerAction({ request }: ActionFunctionArgs) {

    const formData = await request.formData();
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "")
    const confirmPassword = String(formData.get("confirmPassword") ?? "");

    // form validation here
    if (password != confirmPassword) {
        const result: RegisterActionData = {
            fieldErrors: {
                password: ["Passwords do not match"]
            }
        }

        return data(result, { status: 400 });
    }

    try {
        await register({ email, password })
    } catch (error) {


        if (error instanceof ApiError && error.status == 400 && error.validationErrors) {

            // get keys, check if contains password or email

            const fieldErrors: NonNullable<RegisterActionData["fieldErrors"]> = {};

            for (const [code, messages] of Object.entries(error.validationErrors)) {
                if (code.toLowerCase().includes("password")) {
                    fieldErrors.password ??= [];
                    fieldErrors.password.push(...messages);
                }

                if (code.toLowerCase().includes("email")) {
                    fieldErrors.email ??= [];
                    fieldErrors.email.push(...messages);
                }
            }


            const result: RegisterActionData = { fieldErrors };

            return data(result, { status: 400 });
        }

        const result: RegisterActionData = { submissionError: "Unable to register. Please try again" }
        return data(result, { status: 503 })

    }

    return redirect("/login");
}


export async function logoutAction() {

    await logout();

    return redirect("/");
}

