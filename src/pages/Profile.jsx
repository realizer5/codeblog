import { useForm } from "react-hook-form"
import { Button, Container, Input, LoadingDots, MfaSetup, } from "../components"
import service from "../appwrite/config";
import { useDispatch, useSelector } from "react-redux";
import { Pencil, X, Check } from "lucide-react";
import { useState, useEffect } from "react";
import { dummyUser } from "../assets";
import { useNavigate } from "react-router";
import authService from "../appwrite/auth";
import { login, logout } from "../store/authSlice"

const Profile = () => {
    const [pfp, setPfp] = useState(false);
    const [editUsername, setEditUsername] = useState(false);
    const [loading, setLoading] = useState(true);
    const userData = useSelector((state) => state.auth.userData);
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { isDirty }, resetField, reset, watch } = useForm({
        defaultValues: { name: userData.name, image: "" } // annoying bug with formState isDirty is you need to provide a defaultValue for everything i didn't for image and it had bugs when reseting
    });
    const dispatch = useDispatch();

    const submit = async (data) => {
        try {
            if (data.image[0]) {
                await service.deletePfp(userData.$id);
                await service.uploadPfp(data.image[0], userData.$id);
            }
        } catch {
            console.warn("image not given");
        }
        if (data.name != userData.name) {
            try {
                await authService.updateName(data.name);
                const userData = await authService.getCurrentUser();
                if (userData) {
                    dispatch(login({ userData }))
                } else {
                    dispatch(logout());
                }
            } catch {
                console.error("failed updating userData");
            }
        }
        if (data.image[0]) {
            window.location.reload(true);
        } else {
            navigate("/");
        }
    };

    const handleReset = () => {
        reset();
        setPfp(service.getProfilePreview(userData.$id));
        setEditUsername(false);
    };

    useEffect(() => {
        service.checkPfp(userData.$id).then(() => {
            setPfp(service.getProfilePreview(userData.$id));
        }
        ).catch(() => {
            setPfp(dummyUser);
        }
        ).finally(() => { setLoading(false) });
    }, [setPfp]);

    useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (name === "image" && value.image) {
                const image = URL.createObjectURL(value.image[0]);
                setPfp(image);
            }
        });
        return () => {
            subscription.unsubscribe();
        }
    }, [watch, setPfp]);

    return (
        <Container className="my-10 max-w-2xl">
            <div className="text-center mb-8">
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-light">Profile</h1>
                <p className="mt-2 text-sm text-gray-dark">Manage your name, picture, and account details.</p>
            </div>
            <form onSubmit={handleSubmit(submit)} className="flex flex-col gap-6">
                {/* Account details */}
                <section className="bg-surface border border-hairline rounded-2xl p-5 sm:p-6 space-y-4 shadow-soft">
                    <h2 className="text-lg font-bold text-gray-light">Account details</h2>
                    <div>
                        {!editUsername ? (
                            <div className="flex items-center justify-between gap-3 rounded-lg bg-blue-dark border border-hairline px-3.5 py-2.5">
                                <div>
                                    <p className="text-xs text-gray-dark mb-0.5">Name</p>
                                    <p className="font-semibold text-gray-light">{userData.name}</p>
                                </div>
                                <Button type="button" onClick={() => setEditUsername(true)} aria-label="Edit name" className="px-3 py-2">
                                    <Pencil size={16} />
                                </Button>
                            </div>
                        ) : (
                            <div className="flex items-end gap-3">
                                <Input label="Name" {...register("name")} />
                                <Button type="button" onClick={() => { setEditUsername(false); resetField('name'); }} aria-label="Cancel editing name" className="px-3 py-2.5 mb-[1px]">
                                    <X size={16} />
                                </Button>
                            </div>
                        )}
                    </div>
                    <div className="rounded-lg bg-blue-dark border border-hairline px-3.5 py-2.5">
                        <p className="text-xs text-gray-dark mb-0.5">Email</p>
                        <p className="font-medium text-gray-light">{userData.email}</p>
                    </div>
                </section>

                {/* Avatar */}
                <section className="bg-surface border border-hairline rounded-2xl p-5 sm:p-6 shadow-soft flex flex-col items-center gap-3">
                    <h2 className="text-lg font-bold text-gray-light self-start">Profile picture</h2>
                    <div className="group relative w-fit flex justify-center items-center">
                        {loading ? <LoadingDots className="h-40 w-40" /> :
                            (<>
                                <Input type="file" className="opacity-0 absolute inset-0 cursor-pointer z-30 w-full h-full" accept="image/png, image/jpg, image/jpeg"
                                    {...register("image")} />
                                <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 duration-200 z-20 bg-blue-dark/50 rounded-lg">
                                    <Pencil className="text-gray-light" />
                                </span>
                                <img src={pfp || dummyUser} alt={userData.name} className="rounded-lg w-40 h-40 sm:w-48 sm:h-48 object-cover border border-hairline z-10" />
                            </>
                            )}
                    </div>
                    <p className="text-xs text-gray-dark">PNG, JPG, or JPEG. Hover and click to replace.</p>
                </section>

                {/* Actions */}
                <div className={`flex items-center justify-center gap-4 ${!isDirty && "hidden"}`}>
                    <Button type="button" bgColor="bg-blue-light" textColor="text-gray-light"
                        onClick={handleReset}>
                        Reset
                    </Button>
                    <Button type="submit" bgColor="bg-accent" textColor="text-blue-dark" hoverColor="hover:bg-accent-light">
                        <Check size={16} /> Save Changes
                    </Button>
                </div>
            </form>

            <MfaSetup />
        </Container >
    )
}

export default Profile
