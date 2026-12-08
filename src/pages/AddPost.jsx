import { Container, PostForm } from "../components"

export default function AddPost() {
    return (
        <div className="py-8 sm:py-12">
            <Container className="max-w-5xl">
                <div className="mb-6 px-2">
                    <p className="text-accent text-sm font-semibold tracking-wide uppercase mb-1">New post</p>
                    <h1 className="text-2xl sm:text-3xl font-bold">Write something worth reading</h1>
                    <p className="mt-2 text-sm text-gray-dark">
                        Add a title, rich content, a cover image, and publish when you&apos;re ready.
                    </p>
                </div>
                <PostForm />
            </Container>
        </div>
    )
}
