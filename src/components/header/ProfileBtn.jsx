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
            dispatch(logout);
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
        { name: "My posts", slug: "/my-posts", active: authStatus, },
    ]

    useEffect(() => {
        if (showOption) {
            document.body.addEventListener("click", handleClickOutside);
        } else {
            document.body.removeEventListener("click", handleClickOutside);
        }

        service.checkPfp(userData.$id).then(() => { setPfp(true) }).catch(() => { setPfp(false) })

        return () => {
            document.body.removeEventListener("click", handleClickOutside);
        };
    }, [showOption]);

    return (
        <div className="relative">
            <button onClick={() => setShowOption(!showOption)} ref={profileButtonRef}
                className={`rounded-full border-2 ${showOption ? "border-accent" : "border-gray-dark"} p-0.5 duration-200 cursor-pointer aspect-square w-10 overflow-hidden`}>
                <img src={pfp ? service.getProfilePreview(userData.$id) : dummyUser} alt={userData?.name || "Profile"} className="rounded-full w-full h-full object-cover" />
            </button >
            {showOption &&
                <ul ref={popoverRef} className="mt-3 bg-surface border border-hairline absolute right-0 text-left p-2 rounded-xl text-nowrap shadow-lift min-w-52">
                    {navItems.map((item) => item.active ? (
                        <li key={item.name} className="flex md:hidden items-center">
                            <NavLink className={({ isActive }) => `${isActive ? "text-accent bg-blue-light" : "text-gray-light"} font-semibold inline-block px-4 py-2 duration-200 hover:bg-blue-light rounded-md active:bg-blue-dark w-full`}
                                to={item.slug} >
                                {item.name}
                            </NavLink>
                        </li>
                    ) : null)}
                    <li>
                        <Link to={`/profile`} onClick={() => setShowOption(false)}
                            className="grid hover:bg-blue-light px-4 py-2 rounded-md duration-200 cursor-pointer w-full">
                            <span className="text-base font-semibold text-gray-light">{userData?.name}</span><span className="text-gray-dark text-sm">{userData?.email}</span>
                        </Link>
                    </li>
                    <li><button onClick={logoutHandler} className="w-full text-left hover:bg-blue-light px-4 py-2 rounded-md duration-200 cursor-pointer text-gray-light">Log Out</button></li>
                </ul>
            }
        </div>
    )
}
