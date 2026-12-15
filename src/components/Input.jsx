import { useId } from "react"

const Input = ({ label, type = "text", className = "", custom = false, ref, ...props }) => {
    const id = useId();

    return (
        <div className="w-full">
            {label && <label htmlFor={id} className="mb-2 block text-sm font-semibold tracking-wide text-gray-light">{label}</label>}
            <input id={id} type={type} className={custom ? custom : `min-h-12 rounded-xl border border-slate-light bg-[#1b233a] px-4 py-2.5 text-gray-light shadow-inner shadow-black/10 outline-none transition placeholder:text-gray-dark focus:border-coral focus:ring-4 focus:ring-coral/20 w-full ${className}`} ref={ref} {...props} />
        </div>
    )
}

export default Input;
