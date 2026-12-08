export default function HomeCard({ items = [] }) {
    return (
        <>
            {items?.map((item, index) => (
                <div key={item.text} className={`group bg-blue-dark border border-hairline rounded-xl p-5 w-full
                    hover:border-accent/50 hover:bg-surface-hover duration-200 shadow-soft ${items.length == index + 1 ? "md:col-span-2" : ""}`} >
                    <div className="bg-blue-light border border-hairline rounded-xl p-2.5 w-fit text-accent group-hover:scale-105 duration-200">
                        {item.icon}
                    </div>
                    <p className="mt-4 ml-1 text-gray-light font-medium leading-snug">{item.text}</p>
                </div >))}
        </>
    )
}
