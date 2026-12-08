export default function Card({ children }) {
    return (
        <div className='border border-hairline rounded-xl bg-surface shadow-soft'>
            {children}
        </div>
    )
}
