export default function Button({ children, type = "button", bgColor = "bg-blue-dark", textColor = "text-gray-light", hoverColor = "hover:bg-slate-light", className = "", ...props }) {
    const hasPaddingX = /(^|\s)(px|p|pl|pr)-/.test(className);
    const hasPaddingY = /(^|\s)(py|p|pt|pb)-/.test(className);

    return (
        <button type={type} className={`inline-flex items-center justify-center gap-2 text-center border border-slate-light cursor-pointer
            ${hasPaddingX ? "" : "px-4"} ${hasPaddingY ? "" : "py-2"} rounded-lg font-medium
            ${bgColor} ${textColor} duration-200 ${hoverColor} hover:border-accent/50 focus-visible:outline-accent
            disabled:opacity-50 disabled:cursor-not-allowed ${className}`} {...props}>
            {children}
        </button>
    )
}
