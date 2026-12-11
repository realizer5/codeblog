import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { useSelector } from "react-redux";
import { Query } from "appwrite";
import { NotebookPen, Pencil, Eye, FileText, CheckCircle2, Clock3, Filter, Plus } from "lucide-react";
import service from "../appwrite/config";
import { Button, Container, LoadingDots, PostAuthor } from "../components";

function plainText(html = "") {
    return String(html)
        .replace(/<[^>]*>/g, " ")
        .replace(/&nbsp;/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/\s+/g, " ")
        .trim();
}

function formatDate(value) {
    if (!value) return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

function MyPostCard({ post }) {
    const excerpt = plainText(post.content).slice(0, 180);
    const published = post.status === "active";

    return (
        <article className="group bg-surface border border-hairline rounded-2xl overflow-hidden shadow-soft hover:shadow-lift hover:border-accent/30 duration-300">
            <div className="grid sm:grid-cols-[13rem_1fr]">
                <Link to={`/post/${post.$id}`} className="block bg-blue-dark min-h-40 sm:min-h-full overflow-hidden">
                    {post.featuredImage ? (
                        <img
                            src={service.getFilePreview(post.featuredImage)}
                            alt={post.title}
                            className="w-full h-full min-h-40 object-cover object-center group-hover:scale-[1.02] duration-500"
                            loading="lazy"
                        />
                    ) : (
                        <div className="w-full h-full min-h-40 flex items-center justify-center text-gray-dark">
                            <FileText size={30} />
                        </div>
                    )}
                </Link>
                <div className="p-5 min-w-0 flex flex-col">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold border ${published
                            ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/25"
                            : "bg-amber-500/10 text-amber-300 border-amber-500/25"}`}>
                            {published ? <CheckCircle2 size={13} /> : <Clock3 size={13} />}
                            {published ? "Published" : "Draft"}
                        </span>
                        {post.$createdAt && <time className="text-xs text-gray-dark">{formatDate(post.$createdAt)}</time>}
                    </div>
                    <h2 className="text-xl font-bold leading-snug text-gray-light line-clamp-2">
                        <Link to={`/post/${post.$id}`} className="hover:text-accent-light duration-200">{post.title}</Link>
                    </h2>
                    <p className="mt-2 text-sm text-gray-dark leading-relaxed line-clamp-3 flex-1">
                        {excerpt ? `${excerpt}${plainText(post.content).length > 180 ? "…" : ""}` : "No content yet."}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-2">
                        <Link to={`/edit-post/${post.$id}`}>
                            <Button className="px-3 py-1.5 text-sm"><Pencil size={15} /> Edit</Button>
                        </Link>
                        <Link to={`/post/${post.$id}`}>
                            <Button className="px-3 py-1.5 text-sm"><Eye size={15} /> View</Button>
                        </Link>
                    </div>
                </div>
            </div>
        </article>
    )
}

export default function MyPosts() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState("all");
    const userData = useSelector((state) => state.auth.userData);

    useEffect(() => {
        if (!userData?.$id) {
            return;
        }

        let cancelled = false;
        service.getAllPosts([
            Query.equal("userId", userData.$id),
            Query.orderDesc("$createdAt"),
            Query.limit(100),
        ]).then((result) => {
            if (!cancelled && result) setPosts(result.documents || []);
        }).finally(() => {
            if (!cancelled) setLoading(false);
        });

        return () => { cancelled = true; };
    }, [userData?.$id]);

    const counts = useMemo(() => ({
        all: posts.length,
        active: posts.filter((post) => post.status === "active").length,
        inactive: posts.filter((post) => post.status !== "active").length,
    }), [posts]);

    const visiblePosts = useMemo(() => {
        if (filter === "all") return posts;
        if (filter === "inactive") return posts.filter((post) => post.status !== "active");
        return posts.filter((post) => post.status === filter);
    }, [posts, filter]);

    if (loading) return <LoadingDots className="min-h-screen" />;

    return (
        <Container className="py-8 sm:py-12 max-w-5xl">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8">
                <div>
                    <p className="text-accent text-sm font-semibold tracking-wide uppercase mb-2">Your writing</p>
                    <h1 className="text-3xl sm:text-4xl font-bold">My posts</h1>
                    <p className="mt-2 text-gray-dark">Manage published posts and drafts, then keep improving what you&apos;ve shared.</p>
                </div>
                <Link to="/add-post">
                    <Button bgColor="bg-accent" textColor="text-blue-dark" hoverColor="hover:bg-accent-light" className="px-4 py-2.5">
                        <Plus size={18} /> New post
                    </Button>
                </Link>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="rounded-xl bg-surface border border-hairline p-4">
                    <p className="text-xs text-gray-dark uppercase tracking-wide mb-1">Total</p>
                    <p className="text-2xl font-bold">{counts.all}</p>
                </div>
                <div className="rounded-xl bg-surface border border-hairline p-4">
                    <p className="text-xs text-gray-dark uppercase tracking-wide mb-1">Published</p>
                    <p className="text-2xl font-bold text-emerald-300">{counts.active}</p>
                </div>
                <div className="rounded-xl bg-surface border border-hairline p-4">
                    <p className="text-xs text-gray-dark uppercase tracking-wide mb-1">Drafts</p>
                    <p className="text-2xl font-bold text-amber-300">{counts.inactive}</p>
                </div>
            </div>

            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-y border-hairline py-4">
                <PostAuthor userId={userData?.$id} name={userData?.name} />
                <div className="flex items-center gap-2 overflow-x-auto">
                    <Filter size={16} className="text-gray-dark shrink-0" />
                    {[
                        { value: "all", label: "All" },
                        { value: "active", label: "Published" },
                        { value: "inactive", label: "Drafts" },
                    ].map((item) => (
                        <button
                            key={item.value}
                            type="button"
                            onClick={() => setFilter(item.value)}
                            className={`rounded-full px-3.5 py-1.5 text-sm font-medium duration-200 cursor-pointer whitespace-nowrap ${filter === item.value
                                ? "bg-accent text-blue-dark"
                                : "bg-blue-light text-gray-dark hover:text-gray-light border border-hairline"}`}
                        >
                            {item.label} <span className="opacity-70">{counts[item.value]}</span>
                        </button>
                    ))}
                </div>
            </div>

            {posts.length === 0 ? (
                <div className="text-center bg-surface border border-dashed border-hairline rounded-2xl p-10 sm:p-14">
                    <span className="inline-flex bg-blue-light border border-hairline rounded-xl p-3 text-accent mb-4">
                        <NotebookPen />
                    </span>
                    <h2 className="text-xl font-bold">You haven&apos;t written anything yet</h2>
                    <p className="mt-2 text-gray-dark max-w-md mx-auto leading-relaxed">
                        Create your first post, add a cover image, and publish something worth reading.
                    </p>
                    <div className="mt-6">
                        <Link to="/add-post">
                            <Button bgColor="bg-accent" textColor="text-blue-dark" hoverColor="hover:bg-accent-light">
                                <Plus size={18} /> Write your first post
                            </Button>
                        </Link>
                    </div>
                </div>
            ) : visiblePosts.length === 0 ? (
                <div className="text-center text-gray-dark border border-hairline rounded-2xl p-10">
                    No posts match this filter.
                </div>
            ) : (
                <div className="space-y-4">
                    {visiblePosts.map((post) => <MyPostCard key={post.$id} post={post} />)}
                </div>
            )}
        </Container>
    )
}
