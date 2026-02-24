import { Form, Formik, type FormikHelpers } from "formik";
import arianaLogo from "/arianalabs.png";
import * as Yup from "yup";
import InputForm from "../../components/FormInput";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../features/auth/useAuth";
import { useLogin } from "../../hooks/useLogin";
import { isAxiosError } from "axios";

const LoginPage = () => {
  const { login } = useAuth();

  const initialValues = {
    username: "",
    password: "",
  };
  const navigate = useNavigate();
  const { mutateAsync } = useLogin();

  type Values = { username: string; password: string };
  const handleSubmit = async (
    values: Values,
    { setSubmitting, setErrors, resetForm }: FormikHelpers<Values>,
  ) => {
    try {
      const data = await mutateAsync(values);

      if (data.token) {
        login(data);

        setErrors({});
        resetForm();

        navigate("/");
      }
    } catch (error: unknown) {
      const response = isAxiosError(error) ? error.response?.data ?? {} : {};
      const fieldErrors: Record<string, string> = {};
      if (response?.username?.[0]) fieldErrors.username = response.username[0];
      if (response?.password?.[0]) fieldErrors.password = response.password[0];
      if (response?.non_field_errors?.[0]) fieldErrors.password = response.non_field_errors[0];
      if (Object.keys(fieldErrors).length > 0) {
        setErrors(fieldErrors);
      } else {
        setErrors({ password: "Invalid username or password" });
      }
    } finally {
      setSubmitting(false);
    }
  };

  const validationSchema = Yup.object({
    username: Yup.string().required("Username is required"),
    password: Yup.string().required("Password is required"),
  });

  return (
    <div className="min-h-screen grid place-items-center bg-gray-50">
      <div className="w-96 border-solid border-gray-200 border-2 rounded-lg p-6 flex flex-col gap-6 bg-white">
        <img src={arianaLogo} />
        <div className="text-left">
          <h2 className="text font-semibold text-2xl mb-3">Login</h2>
          <p>Enter your username and password to login to your account.</p>
        </div>
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form>
              <div className="text-left  flex flex-col gap-4">
                <InputForm name="username" label="Username" />
                <InputForm name="password" label="Password" type={"password"} />
              </div>
              <button
                disabled={isSubmitting}
                className={`bg-black w-full mt-6 text-amber-50 rounded-md h-11 inline-flex items-center justify-center gap-2 transition-opacity ${
                  isSubmitting ? "opacity-60 cursor-not-allowed" : "hover:bg-black/90"
                }`}
              >
                {isSubmitting && (
                  <span className="inline-block h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                )}
                <span>{isSubmitting ? "Logging in..." : "Login"}</span>
              </button>
            </Form>
          )}
        </Formik>
        <p className="">
          Don’t have an account? <Link to={"/signup"}>Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
