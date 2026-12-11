import { useState } from "react"
import authService, { getAuthErrorMessage } from "../appwrite/auth"
import { Link, useNavigate } from "react-router";
import { login } from "../store/authSlice";
import { Button, Input, Logo } from ".";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";

export default function Signup() {
    const navigate = useNavigate();
    const [error, setError] = useState("");
    const dispatch = useDispatch();
    const { register, handleSubmit } = useForm();

    const create = async (data) => {
        setError("");
        try {
            const userData = await authService.createAccount(data);
            if (userData) {
                const userData = await authService.getCurrentUser();
                if (userData) dispatch(login({ userData }));
                navigate("/");
            }
        } catch (error) {
            setError(getAuthErrorMessage(error, "Couldn't create your account. Please check your details and try again."));
        }
    };

    return (
        <div className="flex items-center justify-center px-4">
            <div className={`mx-auto w-full max-w-md bg-surface rounded-2xl p-8 sm:p-10 border border-hairline shadow-lift`}>
                <div className="mb-4 flex justify-center">
                    <span className="inline-block w-full max-w-[64px]">
                        <Logo className="w-full h-auto rounded-lg" />
                    </span>
                </div>
                <h2 className="text-center text-2xl font-bold leading-tight">Create your account</h2>
                <p className="mt-2 text-center text-base text-gray-dark">
                    Already have an account?&nbsp;
                    <Link
                        to="/login"
                        className="font-medium text-accent transition-all duration-200 hover:underline hover:text-accent-light"
                    >
                        Sign in
                    </Link>
                </p>
                {error && <p className="text-red-400 mt-8 text-center text-sm bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">{error}</p>}

                <form onSubmit={handleSubmit(create)} className="mt-8">
                    <div className='space-y-5'>
                        <Input label="Full Name" placeholder="Enter your full name" {...register("name",
                            { required: true, })} />
                        <Input label="Email" placeholder="you@example.com" type="email" {...register("email", {
                            required: true, validate: {
                                matchPattern: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ||
                                    "Email address must be a valid address",
                            }
                        })} />
                        <Input label="Password" type="password" placeholder="Create a password"
                            {...register("password", { required: true, })} />
                        <Button type="submit" className="w-full py-2.5" bgColor="bg-accent" textColor="text-blue-dark" hoverColor="hover:bg-accent-light">
                            Create account
                        </Button>
                    </div>
                </form>
            </div>

        </div>
    )
}
