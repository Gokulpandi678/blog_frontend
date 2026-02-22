import { useState, useEffect } from "react";
import InputField from "../../common/ui/InputField";
import useSearch from "../../../hooks/blog/useSearch";
import { useDebounce } from "../../../hooks/common/useDebounce";
import NavSearchResultCard from "./NavSearchResultCard";
import toast from "react-hot-toast";
import Dropdown from "../../common/ui/Dropdown";

const NavSearch = ({ open, onClose }) => {

  const [searchInput, setSearchInput] = useState("");

  const { data, error, validationError, handleSearch, isLoading } = useSearch();

  const debouncedSearch = useDebounce(searchInput, 500);

  useEffect(() => {
    if (debouncedSearch) {
      handleSearch(debouncedSearch);
    }
  }, [debouncedSearch, handleSearch]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch(searchInput);
    }
  };

  if (error) {
    toast.error(error)
  }

  return (
    <div className="absolute left-7 top-5">

      <Dropdown open={open} setOpen={(value) => !value && onClose()}>

        <div className="relative w-full ">

          <InputField
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={handleKeyDown}
            error={validationError}
            placeholder="Search articles, title..."
            type="search"
          />

          {debouncedSearch && (
            <div className="absolute top-10 w-full bg-white border rounded-b-lg shadow-lg max-h-60 overflow-y-auto z-50">

              {isLoading && (
                <div className="p-4 text-center text-sm">
                  Loading...
                </div>
              )}

              {!isLoading && data?.result?.length === 0 && (
                <div className="p-4 text-center text-sm">
                  Oops!.. No Results Found
                </div>
              )}

              {!isLoading && data?.result?.length > 0 &&
                data.result.map(post => (
                  <NavSearchResultCard
                    key={post.postId}
                    post={post}
                  />
                ))
              }

            </div>
          )}

        </div>
      </Dropdown>
    </div>
  );
};

export default NavSearch;
