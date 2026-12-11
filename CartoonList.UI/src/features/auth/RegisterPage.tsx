import { Form, useActionData, useNavigation } from "react-router";
import PageContainer from "../../components/PageContainer";
import type { registerAction } from "./authActions";

function RegisterPage() {
  const actionData = useActionData<typeof registerAction>();
  const navigation = useNavigation();

  const isLoading = navigation.state === "submitting";
  return (
    <PageContainer>
      <div className="flex-1 flex flex-col justify-center items-center gap-6">
        <h1 className="text-3xl font-bold">Register</h1>
        <Form method="POST" className="w-full max-w-xs">
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4">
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
              id="password"
              name="password"
              type="password"
              className="input w-full"
              placeholder="Password"
              autoComplete="new-password"
              required
            />

            <label htmlFor="confirmPassword" className="label">
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              className="input w-full"
              placeholder="Confirm Password"
              autoComplete="new-password"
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
              className="btn btn-primary mt-4 w-full"
            >
              {isLoading ? "Registering..." : "Register"}
            </button>
          </fieldset>
        </Form>
      </div>
    </PageContainer>
  );
}

export default RegisterPage;
