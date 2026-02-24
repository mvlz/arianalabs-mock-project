import { useFormikContext } from "formik";

const InputForm = ({ label, name, type = "text", children }) => {
  const { values, errors, touched, handleChange, handleBlur } =
    useFormikContext();

  return (
    <div className="formControl flex flex-col gap-2">
      <label
        className={`text-sm font-medium ${errors[name] && touched[name] ? "text-red-600" : "text-black"}`}
        htmlFor={name}
      >
        {label}
      </label>
      <input
        className="border-solid border-gray-200 border-2 h-10 rounded-md px-3 py-2.5"
        type={type}
        id={name}
        name={name}
        value={values[name]}
        onChange={handleChange}
        onBlur={handleBlur}
      />

      {children}
      {errors[name] && touched[name] && (
        <div className="text-red-600">{errors[name]}</div>
      )}
    </div>
  );
};

export default InputForm;
