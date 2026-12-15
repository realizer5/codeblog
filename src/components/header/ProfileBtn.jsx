import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store/authSlice';
import service from "../../appwrite/config";
import authService from "../../appwrite/auth";
import { NavLink, Link } from "react-router";
import { dummyUser } from "../../assets";

export default function ProfileBtn() {
    const [showOption, setShowOption] = useState(false);
    const [pfp, setPfp] = useState(false);
    const userData = useSelector(state => state.auth.userData);
    const dispatch = useDispatch();
    const logoutHandler = () => {
        authService.logout().then(() => {
            dispatch(logout());
            window.location.reload();
        })
    }
    const popoverRef = useRef(null);
    const profileButtonRef = useRef(null);

    const handleClickOutside = (event) => {
        if (popoverRef.current && !popoverRef.current.contains(event.target) &&
            !profileButtonRef.current.contains(event.target)) {
            setShowOption(false);
        }
    };

    const authStatus = useSelector((state) => state.auth.status);
    const navItems = [
        { name: 'Home', slug: "/", active: authStatus },
        { name: "All Posts", slug: "/all-posts", active: authStatus, },
    ]

    useEffect(() => {
        if (showOption) {
            document.body.addEventListener("click", handleClickOutside);
        } else {
            document.body.removeEventListener("click", handleClickOutside);
        }

        service.checkPfp(userData.$id).then(data => { setPfp(true) }).catch(err => { setPfp(false) })

        return () => {
            document.body.removeEventListener("click", handleClickOutside);
        };
    }, [showOption]);

    return (
        <div className="relative">
            <button type="button" aria-label="Open account menu" aria-expanded={showOption} onClick={() => setShowOption(!showOption)} ref={profileButtonRef}
                className={`rounded-full border-2 ${showOption ? "border-gray-light" : "border-gray-dark"} p-1 duration-200 cursor-pointer aspect-square w-10 `}>
                <img src={pfp ? service.getProfilePreview(userData.$id) : dummyUser} alt="" className="rounded-full" />
            </button >
            {showOption &&
                <ul ref={popoverRef} className="mt-3 absolute right-0 min-w-52 rounded-2xl border border-white/10 bg-blue-dark p-3 text-nowrap text-center shadow-xl shadow-blue-dark/20">
                    {navItems.map((item) => item.active ? (
                        <li key={item.name} className="flex md:hidden items-center">
                            <NavLink className={({ isActive }) => `${isActive ? "text-coral" : "text-gray-light"} font-semibold inline-block px-4 py-2 duration-200 hover:bg-blue-light hover:text-gray-light rounded-md active:bg-blue-dark w-full`}
                                to={item.slug} >
                                {item.name}
                            </NavLink>
                        </li>
                    ) : null)}
                    <li>
                        <Link to={`/profile`} onClick={() => setShowOption(false)}
                            className="grid hover:bg-blue-light hover:text-gray-light px-4 py-2 rounded-md duration-200 cursor-pointer w-full">
                            <span className="text-base">{userData?.name}</span><span className="text-gray-dark text-sm">{userData?.email}</span>
                        </Link>
                    </li>
                    <li><button onClick={logoutHandler} className="w-full hover:bg-blue-light hover:text-gray-light px-4 py-2 rounded-md duration-200 cursor-pointer">Log Out</button></li>
                </ul>
            }
        </div>
    )
}
