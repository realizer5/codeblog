export default function Container({ children, className = "" }) {
    const hasMaxWidth = /(^|\s)max-w-/.test(className);
    return <div className={`w-full mx-auto px-4 ${hasMaxWidth ? "" : "max-w-7xl"} ${className}`}> {children} </div>;
}
