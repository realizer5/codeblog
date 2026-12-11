import { useState, useEffect } from "react"
import { Container, PostForm } from "../components"
import service from "../appwrite/config"
import { useNavigate, useParams } from "react-router";

export default function EditPost() {
    const [post, setPost] = useState(null);
    const { slug } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        if (slug) {
            service.getPost(slug).then((post) => {
                if (post) {
                    setPost(post);
                }
            })
        } else {
            navigate("/");
        }
    }, [slug, navigate]);

    return post && <div className="py-8 sm:py-12">
        <Container className="max-w-6xl">
            <div className="mb-6 px-2">
                <p className="text-accent text-sm font-semibold tracking-wide uppercase mb-1">Edit post</p>
                <h1 className="text-2xl sm:text-3xl font-bold">Refine your post</h1>
                <p className="mt-2 text-sm text-gray-dark">
                    Update anything — title, content, cover image, or publishing status.
                </p>
            </div>
            <PostForm post={post} />
        </Container>
    </div>
}
