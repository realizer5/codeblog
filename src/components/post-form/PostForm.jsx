import { useCallback, useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import service from "../../appwrite/config";
import { useNavigate } from "react-router";
import { useSelector } from "react-redux";
import { Button, Input, Select, RTE } from "../";

export default function PostForm({ post }) {
    const [image, setImage] = useState(null);
    const { register, handleSubmit, watch, setValue, control, getValues } = useForm({
        defaultValues: {
            title: post?.title || "", slug: post?.slug || post?.$id || "", content: post?.content || "",
            status: post?.status || "active"
        }
    });

    const navigate = useNavigate();
    const userData = useSelector((state) => state.auth.userData);
    const submit = async (data) => {
        if (post) {
            const file = await service.uploadFile(data.image[0]);
            if (file) {
                service.deleteFile(post.featuredImage);
            }
            const dbPost = await service.updatePost(post.$id, { ...data, featuredImage: file ? file.$id : undefined }, userData?.$id)
            if (dbPost) {
                navigate(`/post/${post.$id}`);
            };
        } else {
            const file = await service.uploadFile(data.image[0]);
            if (file) {
                const fileId = file.$id;
                data.featuredImage = fileId;
                const dbPost = await service.createPost({ ...data, userId: userData.$id });
                if (dbPost) {
                    navigate(`/post/${dbPost.$id}`);
                }
            }
        };
    }

    const slugTransform = useCallback((value) => {
        if (value && typeof value === 'string') {
            return value.trim().toLowerCase()
                .replace(/[^a-zA-Z\d\s]+/g, '-')
                .replace(/\s+/g, '-')
                .replace(/-+/g, '-')
                .replace(/^-+|-+$/g, '')
                .slice(0, 36)
                .replace(/-+$/g, '');
        }
        return "";
    }, []);

    useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (name === "title") {
                setValue("slug", slugTransform(value.title, { shouldValidate: true }));
            }
        });
        return () => {
            subscription.unsubscribe();
        }
    }, [watch, slugTransform, setValue]);

    useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (name === "image" && value.image) {
                const image = URL.createObjectURL(value.image[0]);
                setImage(image);
            }
        });
        return () => {
            subscription.unsubscribe();
        }
    }, [watch, setImage]);

    return (
        <form onSubmit={handleSubmit(submit)} className="grid lg:grid-cols-[minmax(0,1fr)_22rem] gap-5 items-start">
            {/* Main writing area */}
            <div className="min-w-0 w-full space-y-5">
                <section className="bg-surface border border-hairline rounded-2xl p-4 sm:p-5 shadow-soft space-y-4">
                    <div className="flex items-center justify-between gap-3">
                        <h2 className="font-bold text-gray-light">Post details</h2>
                        <span className="text-xs text-gray-dark">Required fields</span>
                    </div>
                    <Input
                        label="Title"
                        placeholder="A clear, inviting title"
                        {...register("title", { required: true })}
                    />
                    <div>
                        <Input
                            label="Slug"
                            placeholder="post-url-slug"
                            {...register("slug", { required: true })}
                            onInput={(e) => {
                                setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
                            }}
                        />
                        <p className="mt-1.5 pl-1 text-xs text-gray-dark">
                            The slug shapes your post&apos;s URL. We generate it from your title; you can adjust it.
                        </p>
                    </div>
                </section>

                <section className="bg-surface border border-hairline rounded-2xl p-4 sm:p-5 shadow-soft">
                    <RTE label="Content" name="content" control={control} defaultValue={getValues("content")} />
                </section>
            </div>

            {/* Publishing sidebar */}
            <aside className="w-full space-y-4 lg:sticky lg:top-24">
                <section className="bg-surface border border-hairline rounded-2xl p-4 sm:p-5 shadow-soft space-y-4">
                    <div>
                        <h2 className="font-bold text-gray-light">Publishing</h2>
                        <p className="mt-1 text-xs text-gray-dark">Cover image, visibility, and final checks.</p>
                    </div>

                    <div>
                        <Input
                            label="Featured Image"
                            type="file"
                            className="mb-1 bg-white text-black"
                            accept="image/png, image/jpg, image/jpeg, image/gif"
                            {...register("image", { required: !post })}
                        />
                        <p className="mt-1.5 pl-1 text-xs text-gray-dark">
                            {post ? "Choose a new image to replace the current one." : "PNG, JPG, JPEG or GIF. Used as your cover image."}
                        </p>
                    </div>

                    {(post || image) && (
                        <div className="w-full rounded-xl border border-hairline bg-blue-dark p-1.5 overflow-hidden">
                            <img
                                src={!image ? service.getFilePreview(post.featuredImage) : image}
                                alt={post?.title || "Cover preview"}
                                className="rounded-lg w-full max-h-56 object-contain object-center"
                            />
                        </div>
                    )}

                    <Select
                        options={["active", "inactive"]}
                        label="Status"
                        {...register("status", { required: true })}
                    />
                    <p className="pl-1 text-xs text-gray-dark leading-relaxed">
                        <strong className="text-gray-light">active</strong> posts appear on the feed;{" "}
                        <strong className="text-gray-light">inactive</strong> posts stay as drafts.
                    </p>

                    <Button type="submit" className="w-full py-2.5" bgColor="bg-accent" textColor="text-blue-dark" hoverColor="hover:bg-accent-light">
                        {post ? "Update post" : "Publish post"}
                    </Button>
                </section>

                <p className="text-xs text-gray-dark px-1 leading-relaxed">
                    Tip: add a strong opening, break up long sections with headings, and include an image or two.
                </p>
            </aside>
        </form>
    )
}
