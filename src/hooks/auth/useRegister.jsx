import { useRegisterApi } from "../api/auth/useAuthMutation";
import useForm from "../form/useForm";

const useRegister = () => {

    const register = useRegisterApi();

    const validationSchema = {
        email: {
            required: true,
            validate: (v) => v.includes("@") ? null : "Invalid email"
        },
        password: {
            required: true,
            minLength: 8
        },
        name: {
            required: true
        }
    };

    const registerFn = (data) => register.mutate(data);

    const form = useForm({
        initialValues:{
            name:"",
            email:"",
            password:""
        },
        validationSchema,
        onSubmit: registerFn
    })

    const inputFields = [
        {
      label: "Name",
      name: "name",
      value: form.values.name,
      onChange: form.handleChange,
      error: form.touched.name && form.errors.name
    },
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
    isLoading:register.isPending
  };
}

export default useRegister;