import { useState } from "react"; // برای استفاده از useState
import { Form, Formik, type FormikHelpers } from "formik";
import arianaLogo from "/arianalabs.png";
import userIcon from "/user.png";
import plusIcon from "/plus.svg";
import * as Yup from "yup";
import InputForm from "../../components/FormInput";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../features/auth/useAuth";
import { useRegister } from "../../hooks/useRegister";
import { isAxiosError } from "axios";

const SignUp = () => {
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  type Values = {
    username: string;
    password: string;
    confirm_password: string;
    last_name: string;
    first_name: string;
    avatar: File | string | null;
  };
  const initialValues: Values = {
    username: "",
    password: "",
    confirm_password: "",
    last_name: "",
    first_name: "",
    avatar: null,
  };

  const validationSchema = Yup.object({
    first_name: Yup.string().required("First name is required"),
    last_name: Yup.string().required("Last name is required"),
    username: Yup.string().required("Username is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
    confirm_password: Yup.string()
      .oneOf([Yup.ref("password")], "Passwords must match")
      .required("Confirm password is required"),
  });

  const navigate = useNavigate();
  const { login } = useAuth();
  const { mutateAsync } = useRegister();

  const handleSubmit = async (
    values: Values,
    { setSubmitting, setErrors, resetForm }: FormikHelpers<Values>,
  ) => {
    try {
      const formData = new FormData();
      formData.append("username", values.username);
      formData.append("password", values.password);
      formData.append("confirm_password", values.confirm_password);
      formData.append("first_name", values.first_name);
      formData.append("last_name", values.last_name);

      if (values.avatar) {
        formData.append("avatar", values.avatar);
      }

      const data = await mutateAsync(formData);
      console.log("data", data);
      if (data.token) {
        login(data);

        console.log("Register success:", data);
        resetForm();

        navigate("/");
      }
    } catch (error: unknown) {
      const response = isAxiosError(error) ? error.response?.data ?? {} : {};
      const fieldErrors: Record<string, string> = {};
      if (response?.username?.[0]) fieldErrors.username = response.username[0];
      if (response?.password?.[0]) fieldErrors.password = response.password[0];
      if (response?.first_name?.[0]) fieldErrors.first_name = response.first_name[0];
      if (response?.last_name?.[0]) fieldErrors.last_name = response.last_name[0];
      if (response?.confirm_password?.[0])
        fieldErrors.confirm_password = response.confirm_password[0];
      if (response?.non_field_errors?.[0])
        fieldErrors.username = response.non_field_errors[0];
      if (Object.keys(fieldErrors).length > 0) {
        setErrors(fieldErrors);
      } else {
        setErrors({ username: "Registration failed" });
      }
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <div className="min-h-screen grid place-items-center bg-gray-50">
      <div className="w-96 border-solid border-gray-200 border-2 rounded-lg p-6 flex flex-col gap-6 bg-white">
        <img src={arianaLogo} alt="Ariana Labs Logo" />
        <div className="text-left">
          <h2 className="text font-semibold text-2xl mb-3">Sign Up</h2>
          <p>Enter your details to create an account.</p>
        </div>
        <Formik<Values>
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting, setFieldValue }) => (
            <Form>
              <div className="text-left flex flex-col gap-4">
                <div className="flex items-center border-solid border-gray-200 p-3 border-2 rounded-lg justify-between">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                    {avatarPreview ? (
                      <img
                        src={avatarPreview}
                        alt="Avatar Preview"
                        className="w-full h-full object-cover rounded-full"
                      />
                    ) : (
                      <img src={userIcon} alt="User Icon" />
                    )}
                  </div>

                  <label
                    htmlFor="upload"
                    className="cursor-pointer text-black hover:bg-gray-200 rounded-lg w-[87px] h-[36px] flex items-center justify-center text-sm border-solid border-gray-200 border-2"
                  >
                    Upload
                    <img src={plusIcon} alt="Plus Icon" />
                  </label>
                  <input
                    type="file"
                    id="upload"
                    name="avatar"
                    className="hidden"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setFieldValue("avatar", file);
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setAvatarPreview(reader.result as string);
                        };
                        reader.readAsDataURL(file);
                      } else {
                        setFieldValue("avatar", null);
                        setAvatarPreview(null);
                      }
                    }}
                  />
                </div>
                <InputForm name="first_name" label="First Name" />
                <InputForm name="last_name" label="Last Name" />
                <InputForm name="username" label="Username" />
                <InputForm name="password" label="Password" type="password" />
                <InputForm
                  name="confirm_password"
                  label="Confirm Password"
                  type="password"
                />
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
                <span>{isSubmitting ? "Registering..." : "Register"}</span>
              </button>
            </Form>
          )}
        </Formik>
        <p>
          Already have an account? <Link to={"/login"}> Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
