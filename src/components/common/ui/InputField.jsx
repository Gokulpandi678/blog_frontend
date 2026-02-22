import { useState } from "react"
import { Eye, EyeOff } from "lucide-react" // or use any icon library

const InputField = ({
  label,
  value,
  onChange,
  name,
  error,
  type = "text",
  onKeyDown,
  placeholder
}) => {

  const [focus, setFocus] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";
  const inputType = isPassword ? (showPassword ? "text" : "password") : type;

  return (
    <div className='w-75'>
      <div className="relative flex flex-col">
        {label && (
          <label className={`absolute bottom-7.5 left-6 bg-white px-2 dark:bg-background ${focus ? "text-accent" : error ? "text-[#d32f2f]" : "text-border"}`}>
            {label}
          </label>
        )}
        <input
          type={inputType}
          className={`border-2 p-2 rounded focus:outline-none ${focus ? "border-accent" : error ? "border-[#d32f2f]" : "border-border"} dark:${isPassword ? "pr-10" : ""}`}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          value={value}
          name={name}
          onChange={onChange}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(prev => !prev)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-border hover:text-accent"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}

      </div>
      <div>
        {error && <p className="text-[#d32f2f] mb-0 text-xs">{error}</p>}
      </div>
    </div>
  )
}

export default InputField