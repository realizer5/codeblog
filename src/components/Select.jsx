import { useId } from "react"

const Select = ({ options = [], label, className = "", ref, ...props }) => {
    const id = useId();
    return (
        <div className="w-full">
            {label && <label htmlFor={id} className="mb-2 block text-sm font-semibold tracking-wide text-gray-light">{label}</label>}
            <select {...props} id={id} ref={ref} className={`min-h-12 rounded-xl border border-slate-light bg-[#1b233a] px-4 py-2.5 text-gray-light shadow-inner shadow-black/10 outline-none transition focus:border-coral focus:ring-4 focus:ring-coral/20 w-full
                ${className}`}>
                {options?.map((option) => (
                    <option value={option} key={option}>{option}</option>
                ))}
            </select>
        </div >
    )
}

export default Select; // forwardRef is deprecated in react 19 and uses only ref as parameter
