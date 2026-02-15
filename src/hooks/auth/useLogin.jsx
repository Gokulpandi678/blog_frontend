import useForm from "../form/useForm";
import { useAuth } from "../../context/AuthContext";

const useLogin = () => {

  const { login } = useAuth();

  const validationSchema = {
    email: {
      required: true,
      validate: (v) => v.includes("@") ? null : "Invalid email"
    }
  };

  const form = useForm({
    initialValues: {
      email: "",
      password: ""
    },
    validationSchema,
    onSubmit: login
  });

  const inputFields = [
    {
      label: "Email",
      name: "email",
      value: form.values.email,
      onChange: form.handleChange,
      error: form.touched.email && form.errors.email
    },
    {
      label: "Password",
      name: "password",
      value: form.values.password,
      onChange: form.handleChange,
      error: form.touched.password && form.errors.password
    }
  ];

  return {
    inputFields,
    handleSubmit: form.handleSubmit
  };
};

export default useLogin;
