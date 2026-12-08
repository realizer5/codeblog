import { useId } from "react"

const Select = ({ options = [], label, className = "", ref, ...props }) => {
    const id = useId();
    return (
        <div className="w-full">
            {label && <label htmlFor={id} className="inline-block mb-1.5 pl-1 text-sm font-medium text-gray-light">{label}</label>}
            <select {...props} id={id} ref={ref} className={`px-3.5 py-2.5 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full
                focus:border-accent focus:ring-2 focus:ring-accent/30 ${className}`}>
                {options?.map((option) => (
                    <option value={option} key={option}>{option}</option>
                ))}
            </select>
        </div >
    )
}

export default Select; // forwardRef is deprecated in react 19 and uses only ref as parameter
