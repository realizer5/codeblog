import { useState } from "react"
import { Link, useNavigate } from "react-router"
import { login as authLogin } from "../store/authSlice";
import { Button, Input, Logo } from ".";
import authService from "../appwrite/auth";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";

const Login = () => {
    const dispatch = useDispatch();
    const { register, handleSubmit } = useForm();
    const [error, setError] = useState("");
    const navigate = useNavigate("/");

    const login = async (data) => {
        try {
            const session = await authService.login(data);
            if (session) {
                const userData = await authService.getCurrentUser();
                if (userData) dispatch(authLogin({ userData }));
                navigate("/");
            }
        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <div className="flex items-center justify-center w-full px-4">
            <div className={`mx-auto w-full max-w-md bg-surface rounded-2xl p-8 sm:p-10 border border-hairline shadow-lift`}>
                <div className="mb-4 flex justify-center">
                    <span className="inline-block w-full max-w-[64px]">
                        <Logo className="w-full h-auto rounded-lg" />
                    </span>
                </div>
                <h2 className="text-center text-2xl font-bold leading-tight">Welcome back</h2>
                <p className="mt-2 text-center text-base text-gray-dark">
                    Don&apos;t have an account?&nbsp;
                    <Link to="/signup" className="font-medium text-accent transition-all duration-200 hover:underline hover:text-accent-light">
                        Sign up
                    </Link>
                </p>
                {error && <p className="text-center text-red-400 mt-8 text-sm bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">{error}</p>}
                {/* this login is the aync arrow function defined up in this component */}
                <form onSubmit={handleSubmit(login)} className="mt-8">
                    <div className="space-y-5">
                        <Input label="Email" placeholder="you@example.com" type="email" {...register("email",
                            {
                                required: true, validate: {
                                    matchPattern: (value) => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                                        "Email address must be a valid address",
                                },
                            })} />
                        <Input label="Password" placeholder="Enter your password" type="password" {...register("password", { required: true })} />
                        <Button type="submit" className="w-full py-2.5" bgColor="bg-accent" textColor="text-blue-dark" hoverColor="hover:bg-accent-light">Sign in</Button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Login
