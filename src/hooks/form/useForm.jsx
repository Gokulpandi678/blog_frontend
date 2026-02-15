import { useState, useCallback } from "react";

const useForm = ({ initialValues, validationSchema, onSubmit }) => {

    const [values, setValues] = useState(initialValues);
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});

    const validate = useCallback(() => {

        const newErrors = {};

        Object.keys(validationSchema).forEach(field => {

            const rules = validationSchema[field];
            const value = values[field];

            if (rules.required && !value?.trim()) {
                newErrors[field] = `${field} is required`;
                return;
            }

            if (rules.minLength && value.length < rules.minLength) {
                newErrors[field] = `${field} must be ${rules.minLength}+ characters`;
                return;
            }

            if (rules.validate) {
                const error = rules.validate(value);
                if (error) newErrors[field] = error;
            }

        });

        return newErrors;

    }, [values, validationSchema]);

    const handleChange = useCallback((e) => {

        const { name, value } = e.target;

        setValues(prev => ({
            ...prev,
            [name]: value
        }));

        setErrors({})
    }, []);

    const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    setErrors(validationErrors);

    const allTouched = Object.keys(values).reduce((acc, key) => {
        acc[key] = true;
        return acc;
    }, {});
    setTouched(allTouched);

    if (!Object.keys(validationErrors).length) {
        onSubmit(values);
    }
};


    return {
        values,
        errors,
        touched,
        handleChange,
        handleSubmit
    };
};

export default useForm;
