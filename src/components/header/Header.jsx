import { useSelector } from "react-redux";
import { Container, Logo, ProfileBtn } from "../";
import { Link, NavLink } from "react-router";
import { FilePenLine } from "lucide-react";

export default function Header() {
    const authStatus = useSelector((state) => state.auth.status);
    const navItems = [
        { name: 'Home', slug: "/", active: authStatus },
    ]

    return (
        <header className="sticky top-0 z-30 px-3 py-4">
            <Container className="rounded-2xl border border-white/10 bg-blue-dark shadow-xl shadow-blue-dark/10">
                <nav aria-label="Main navigation" className="flex min-h-14 items-center px-3 sm:px-5">
                    <div className="mr-4">
                        <Link to="/" className="flex items-center space-x-2">
                            <Logo className="w-9" />
                            <h1 className="text-xl font-bold tracking-tight">Codeblog<span className="text-coral">.</span></h1>
                        </Link>
                    </div>
                    <ul className="hidden md:flex items-center space-x-2 mx-auto">
                        {navItems.map((item) => item.active ? (
                            <li key={item.name} className="flex items-center">
                                <NavLink className={({ isActive }) => `${isActive ? "text-coral" : "text-gray-light"} font-semibold inline-block px-4 py-2 duration-200 hover:bg-blue-light hover:text-gray-light rounded-md active:bg-blue-dark`}
                                    to={item.slug} >
                                    {item.name}
                                </NavLink>
                            </li>
                        ) : null)}
                    </ul>
                    <ul className="ml-auto md:ml-0 flex items-center space-x-2">
                        {authStatus ? (
                            <>
                                <li className="flex items-center">
                                    <NavLink className={({ isActive }) => `${isActive ? "text-coral" : "text-gray-light"} font-semibold inline-block px-4 py-2 duration-200 hover:bg-blue-light hover:text-gray-light rounded-md active:bg-blue-dark`}
                                        to={"/add-post"} >
                                        <FilePenLine aria-hidden="true" />
                                        <span className="sr-only">Write a new post</span>
                                    </NavLink>
                                </li>
                                <li ><ProfileBtn /></li>
                            </>) : <li><Link to="/login" className="inline-flex min-h-10 items-center rounded-full border border-slate-light px-5 font-semibold transition hover:bg-gray-light hover:text-blue-dark">Sign in</Link></li>}
                    </ul>
                </nav>
            </Container>
        </header>
    )
}

