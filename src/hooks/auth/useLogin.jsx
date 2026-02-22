import useForm from "../form/useForm";
import { useLoginApi } from "../api/auth/useAuthMutation";

const useLogin = () => {

  const login = useLoginApi();

  const validationSchema = {
    email: {
      required: true,
      validate: (v) => v.includes("@") ? null : "Invalid email"
    },
    password: {
      required: true
    }
  };

  const loginFn = (data) => {
    login.mutate(data);
  }

  const form = useForm({
    initialValues: {
      email: "",
      password: ""
    },
    validationSchema,
    onSubmit: loginFn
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
    handleSubmit: form.handleSubmit,
    isLoading:login.isPending
  };
};

export default useLogin;
