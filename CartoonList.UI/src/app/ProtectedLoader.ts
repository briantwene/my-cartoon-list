import { redirect } from "react-router";
import { getCurrentUser } from "../features/auth/authApi";



export async function protectedLoader() {
    const user = await getCurrentUser();

    if (!user) {
        throw redirect("/login")
    }

    return user
}