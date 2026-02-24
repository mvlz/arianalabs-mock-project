import { Form, Formik } from "formik";
import arianaLogo from "/arianalabs.png";
import userIcon from "/user.png";
import plusIcon from "/plus.svg";
import * as Yup from "yup";
import InputForm from "../../components/FormInput";
import { Link, useNavigate } from "react-router-dom";
import { registerRequest } from "../../services/authService";
import { useAuth } from "../../features/auth/useAuth";

const SignUp = () => {
  const initialValues = {
    username: "",
    password: "",
    confirm_password: "",
    last_name: "",
    first_name: "",
    avatar: "",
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

  const handleSubmit = async (
    values,
    { setSubmitting, setErrors, resetForm },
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

      const data = await registerRequest(formData);
      console.log("data", data);
      if (data.token) {
        login(data);

        setErrors({});
        resetForm();

        navigate("/");
      }
    } catch (error) {
      console.log("register error:", error);

      const response = error?.response?.data;

      if (response) {
        if (response.username) {
          setErrors({ username: response.username[0] });
        } else if (response.password) {
          setErrors({ password: response.password[0] });
        } else if (response.non_field_errors) {
          setErrors({ username: response.non_field_errors[0] });
        } else {
          setErrors({ username: "Registration failed" });
        }
      } else {
        setErrors({ username: "Something went wrong" });
      }
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <div>
      <div className="w-96 border-solid border-gray-200 border-2 rounded-lg p-6 flex flex-col gap-6">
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
                <div className="flex items-center  border-solid border-gray-200 p-3 border-2 rounded-lg justify-between">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                    <img src={userIcon} />
                  </div>
                  <label
                    htmlFor="upload"
                    className="cursor-pointer text-black  hover:bg-gray-200 rounded-lg w-[87px] h-[36px] flex items-center justify-center text-sm  border-solid border-gray-200 border-2"
                  >
                    Upload
                    <img src={plusIcon} />
                  </label>
                  <input
                    type="file"
                    id="upload"
                    name="avatar"
                    className="hidden"
                    accept="image/*"
                  />
                </div>
                <InputForm name="first_name" label="First Name" />
                <InputForm name="last_name" label="Last Name" />
                <InputForm name="username" label="Username" />
                <InputForm name="password" label="Password" type={"password"} />
                <InputForm
                  name="confirm_password"
                  label="Confirm Password"
                  type={"password"}
                />
              </div>
              <button
                disabled={isSubmitting}
                className="bg-amber-950 w-full mt-6  text-amber-50"
              >
                Register
              </button>
            </Form>
          )}
        </Formik>
        <p className="">
          Already have an account? <Link to={"/login"}> Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
