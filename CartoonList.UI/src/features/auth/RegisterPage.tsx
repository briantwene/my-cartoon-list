import { Form, useActionData, useNavigation } from "react-router";
import PageContainer from "../catalogue/components/PageContainer";
import type { registerAction } from "./authActions";

function RegisterPage() {
  const actionData = useActionData<typeof registerAction>();
  const navigation = useNavigation();

  const isLoading = navigation.state === "submitting";
  return (
    <PageContainer>
      <div className="flex-1 flex flex-col justify-center items-center gap-6">
        <h1>Register</h1>
        <Form method="POST" className="max-w-sm">
          <fieldset className="fieldset bg-base-100 border-base-300 rounded-box w-xs border p-4">
            {actionData?.submissionError && (
              <p role="alert" className="text-error text-sm">
                {actionData.submissionError}
              </p>
            )}
            <label htmlFor="email" className="label">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="input w-full"
              placeholder="Email"
              autoComplete="email"
              required
            />
            {actionData?.fieldErrors?.email &&
              actionData.fieldErrors.email.map((message, index) => (
                <p key={`email-error ${index}`} className="label text-error">
                  {message}
                </p>
              ))}

            <label htmlFor="password" className="label">
              Password
            </label>
            <input
              name="password"
              type="password"
              className="input w-full"
              placeholder="Password"
              autoComplete="current-password"
              required
            />

            <label htmlFor="password" className="label">
              Confirm Password
            </label>
            <input
              name="confirmPassword"
              type="password"
              className="input w-full"
              placeholder="Confirm Password"
              autoComplete="current-password"
              required
            />
            {actionData?.fieldErrors?.password &&
              actionData.fieldErrors.password.map((message, index) => (
                <p key={`password-error ${index}`} className="label text-error">
                  {message}
                </p>
              ))}

            <button
              disabled={isLoading}
              type="submit"
              className="btn btn-neutral mt-4"
            >
              {isLoading ? "Logging In..." : "Login"}
            </button>
          </fieldset>
        </Form>
      </div>
    </PageContainer>
  );
}

export default RegisterPage;
