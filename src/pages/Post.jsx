import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router";
import service from "../appwrite/config"
import { Button, Container, LoadingDots, PostAuthor, Comments } from "../components"
import parse from "html-react-parser";
import { useSelector } from "react-redux";
import { Pencil, Trash2, ArrowLeft } from "lucide-react";

export default function Post() {
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const { slug } = useParams();
    const navigate = useNavigate();

    const userData = useSelector((state) => state.auth.userData);

    const isAuthor = post && userData ? post.userId === userData.$id : false;

    useEffect(() => {
        if (slug) {
            service.getPost(slug).then((post) => {
                if (post) setPost(post);
                else navigate("/");
            }).finally(() => { setLoading(false) });
        } else navigate("/");
    }, [slug, navigate]);

    const deletePost = () => {
        service.deletePost(post.$id).then((status) => {
            if (status) {
                service.deleteFile(post.featuredImage);
                navigate("/");
            }
        });
    };
    if (!loading) {
        return post ? (
            <Container className="py-8 sm:py-12 max-w-3xl">
                <Link
                    to="/"
                    className="inline-flex items-center gap-1.5 text-sm text-gray-dark hover:text-accent duration-200 mb-6"
                >
                    <ArrowLeft size={16} /> Back to posts
                </Link>

                <article className="w-full">
                    {/* Featured image */}
                    <div className="w-full relative border border-hairline rounded-xl p-1.5 bg-surface shadow-soft mb-6 overflow-hidden flex items-center justify-center min-h-48 max-h-[32rem] bg-blue-dark/30">
                        <img
                            src={service.getFilePreview(post.featuredImage)}
                            alt={post.title}
                            className="rounded-lg mx-auto w-auto max-w-full h-auto max-h-[32rem] object-contain object-center"
                        />

                        {isAuthor && (
                            <div className="absolute right-4 top-4 flex items-center">
                                <Link to={`/edit-post/${post.$id}`}>
                                    <Button className="mr-3 px-3 py-2" aria-label="Edit post">
                                        <Pencil size={18} />
                                        <span className="hidden sm:inline">Edit</span>
                                    </Button>
                                </Link>
                                <Button onClick={deletePost} className="px-3 py-2" aria-label="Delete post">
                                    <Trash2 size={18} />
                                    <span className="hidden sm:inline">Delete</span>
                                </Button>
                            </div>
                        )}
                    </div>

                    {/* Title */}
                    <header className="w-full mb-8">
                        <h1 className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight">{post.title}</h1>
                        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-y border-hairline py-4 text-sm text-gray-dark">
                            <PostAuthor
                                userId={post.userId}
                                name={post.authorName || post.author || post.userName || (isAuthor ? userData?.name : null)}
                            />
                            {post.$createdAt && (
                                <time dateTime={post.$createdAt} className="text-xs sm:text-sm">
                                    {new Date(post.$createdAt).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })}
                                </time>
                            )}
                        </div>
                    </header>

                    {/* Content */}
                    <div className="browser-css">
                        {parse(post.content || "")}
                    </div>

                    <Comments key={post.$id} postId={post.$id} currentUser={userData} />
                </article>
            </Container>
        ) : null;
    } else {
        return (<LoadingDots className="min-h-screen" />)
    };
}
