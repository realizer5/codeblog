export default function Button({ children, type = "button", bgColor = "bg-blue-dark", textColor = "text-gray-light", className = "", ...props }) {
    return (
        <button type={type} className={`inline-flex min-h-11 items-center justify-center border border-transparent cursor-pointer px-5 py-2.5 rounded-full font-semibold ${bgColor} ${textColor} duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-dark/15 active:translate-y-0 ${className}`} {...props}>
            {children}
        </button>
    )
}
