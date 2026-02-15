import { useState } from "react"

const InputField = ({
  label,
  value,
  onChange,
  name,
  error
}) => {

  const [focus, setFocus] = useState(false);

  return (
    <div className='w-75'>
      <div className="relative flex flex-col">
        {label && <label className={`absolute bottom-7.5 left-6 bg-white px-2 dark:bg-background ${focus ? "text-accent dark:text-accent" : "text-border dark:text-border"}`}>{label}</label>}
        <input
          className={`border-2 p-2 rounded focus:outline-none ${focus ? "border-accent" : "border-border"} dark:bg-background`}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          value={value}
          name={name}
          onChange={onChange}
        />
      </div>
      <div>
        {error && <p className="text-[#d32f2f]">{error}</p>}
      </div>
    </div>
  )
}

export default InputField