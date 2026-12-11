import { useSelector } from "react-redux";
import { Container, Logo, ProfileBtn } from "../";
import { Link, NavLink } from "react-router";
import { FilePenLine } from "lucide-react";

const navLinkClass = ({ isActive }) => `${isActive ? "text-accent bg-blue-light" : "text-gray-light"} font-semibold inline-block px-4 py-2 duration-200 hover:bg-blue-light hover:text-accent-light rounded-md active:bg-blue-dark`;

export default function Header() {
    const authStatus = useSelector((state) => state.auth.status);
    const navItems = [
        { name: 'Home', slug: "/", active: authStatus },
        { name: 'My posts', slug: "/my-posts", active: authStatus },
    ]

    return (
        <header className="py-2 px-2 sticky top-0 z-30 bg-blue-dark/90 backdrop-blur border-b border-hairline">
            <Container className="rounded-md">
                <nav className="flex py-1.5 items-center px-1 sm:px-2">
                    <div className="mr-4">
                        <Link to="/" className="flex items-center space-x-2.5 group">
                            <Logo className="w-9 h-9 rounded-lg duration-200 group-hover:scale-105" />
                            <h1 className="text-xl font-bold tracking-tight">Code<span className="text-accent">blog</span></h1>
                        </Link>
                    </div>
                    <ul className="hidden md:flex items-center space-x-1 mx-auto">
                        {navItems.map((item) => item.active ? (
                            <li key={item.name} className="flex items-center">
                                <NavLink className={navLinkClass} to={item.slug} >
                                    {item.name}
                                </NavLink>
                            </li>
                        ) : null)}
                    </ul>
                    <ul className="ml-auto md:ml-0 flex items-center space-x-2">
                        {authStatus ? (
                            <>
                                <li className="flex items-center">
                                    <NavLink className={({ isActive }) => `${isActive ? "text-accent bg-blue-light" : "text-gray-light"} font-semibold inline-flex items-center gap-2 px-3.5 py-2 duration-200 hover:bg-blue-light hover:text-accent-light rounded-md active:bg-blue-dark border border-hairline`}
                                        to={"/add-post"} >
                                        <FilePenLine size={18} />
                                        <span className="hidden sm:inline">Write</span>
                                    </NavLink>
                                </li>
                                <li ><ProfileBtn /></li>
                            </>) : <>
                                <li className="hidden sm:block">
                                    <Link to="/login" className="font-semibold inline-block px-4 py-2 duration-200 hover:bg-blue-light rounded-md active:bg-blue-dark text-gray-light">Sign in</Link>
                                </li>
                                <li>
                                    <Link to="/signup" className="font-semibold border border-accent/50 bg-accent/10 text-accent-light inline-block px-4 py-2 duration-200 hover:bg-accent/20 rounded-md active:bg-blue-dark">Get started</Link>
                                </li>
                            </>}
                    </ul>
                </nav>
            </Container>
        </header>
    )
}
