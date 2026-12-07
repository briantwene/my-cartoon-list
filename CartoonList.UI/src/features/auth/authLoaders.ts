import { getCurrentUser } from "./authApi";

export async function loadCurrentUser() {
  const user = await getCurrentUser();

  if (!user) {
    return null;
  }

  return user;
}
