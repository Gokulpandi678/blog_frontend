import { useState } from "react";
import { usePostSearchApi } from "../api/posts/usePostQuery";

const useSearch = () => {

    const [search, setSearch] = useState("");
    const [validationError, setValidationError] = useState(null);

    const validateSearchInput = (value) => {
        if (!value || value.trim().length === 0) {
            return "Enter something to search!";
        }
        return null;
    };

    const handleSearch = (value) => {

        const error = validateSearchInput(value);

        if (error) {
            setValidationError(error);
            return;
        }

        setValidationError(null);
        setSearch(value);
    };

    const query = usePostSearchApi(search);

    return {
        search,
        handleSearch,
        validationError,
        ...query
    };
};

export default useSearch;
