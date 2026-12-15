import React from 'react'

export default function HomeCard({ items = [] }) {
    return (
        <>
            {items?.map((item, index) => (
                <div key={item.text} className={`rounded-2xl border border-slate-light/50 bg-blue-dark p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md ${items.length == index + 1 ? "md:col-span-2" : ""}`} >
                    <div className="w-fit rounded-xl bg-coral/10 p-3 text-coral">
                        {React.cloneElement(item.icon, { size: 20, 'aria-hidden': true })}
                    </div>
                    <p className="mt-5 text-sm font-semibold leading-6 text-gray-light">{item.text}</p>
                </div >))}
        </>
    )
}
