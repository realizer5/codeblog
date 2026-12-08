import { useEffect, useState } from "react"
import service from "../appwrite/config"
import { Container, LoadingDots, PostCard, Button } from "../components"
import { useSelector } from "react-redux";
import PublicHomepage from "../components/PublicHomepage";
import { Link } from "react-router";
import { NotebookPen, Sparkles } from "lucide-react";

export default function Home() {
    const [loading, setLoading] = useState(true);
    const [posts, setPosts] = useState([]);
    const authStatus = useSelector(state => state.auth.status);
    useEffect(() => {
        service.getAllPosts().then((posts) => {
            if (posts) {
                setPosts(posts.documents);
            }
        }).finally(() => (setLoading(false)));
    }, [])
    if (!authStatus) {
        return (
            <PublicHomepage />
        )
    } else if (posts.length > 0) {
        return (
            <Container className="py-8 sm:py-12 self-stretch w-full">
                <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-bold">Latest posts</h1>
                        <p className="mt-1 text-sm text-gray-dark">Everything published on Codeblog.</p>
                    </div>
                    <Link to="/add-post">
                        <Button bgColor="bg-accent" textColor="text-blue-dark" hoverColor="hover:bg-accent-light">
                            <NotebookPen size={18} /> Write a post
                        </Button>
                    </Link>
                </div>
                <div className="grid gap-4 md:gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                    {posts.map((post) => (
                        <div key={post.$id}>
                            <PostCard {...post} />
                        </div>
                    ))}
                </div>
            </Container>
        )
    } else if (loading) {
        return (<LoadingDots className="min-h-screen" />)
    } else {
        return (
            <Container className="py-16 sm:py-24 self-stretch w-full">
                <div className="max-w-lg mx-auto text-center bg-surface border border-hairline rounded-2xl p-8 shadow-soft">
                    <span className="inline-flex bg-blue-light border border-hairline rounded-xl p-3 text-accent mb-4">
                        <Sparkles />
                    </span>
                    <h1 className="text-2xl font-bold">No posts yet</h1>
                    <p className="mt-2 text-gray-dark leading-relaxed">
                        Nothing has been published so far. Be the first — write a post,
                        add an image, and share what you know.
                    </p>
                    <div className="mt-6">
                        <Link to="/add-post">
                            <Button bgColor="bg-accent" textColor="text-blue-dark" hoverColor="hover:bg-accent-light">
                                <NotebookPen size={18} /> Write the first post
                            </Button>
                        </Link>
                    </div>
                </div>
            </Container>
        )
    }
}
