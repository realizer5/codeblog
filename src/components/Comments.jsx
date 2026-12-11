import { useState } from "react";
import { MessageCircle, Send, Trash2 } from "lucide-react";
import { dummyUser } from "../assets";
import Button from "./Button";
import Input from "./Input";

const storagePrefix = "codeblog-comments:";

function storageKey(postId) {
    return `${storagePrefix}${postId || "unknown"}`;
}

function readComments(postId) {
    if (typeof window === "undefined") return [];
    try {
        const saved = window.localStorage.getItem(storageKey(postId));
        const parsed = saved ? JSON.parse(saved) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function writeComments(postId, comments) {
    if (typeof window === "undefined") return;
    try {
        window.localStorage.setItem(storageKey(postId), JSON.stringify(comments));
    } catch {
        // Local comments are optional; never block reading or writing a post.
    }
}

function formatCommentDate(value) {
    try {
        return new Date(value).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
    } catch {
        return "";
    }
}

export default function Comments({ postId, currentUser }) {
    const [comments, setComments] = useState(() => readComments(postId));
    const [name, setName] = useState(currentUser?.name || "");
    const [body, setBody] = useState("");
    const [error, setError] = useState("");

    const updateComments = (nextComments) => {
        setComments(nextComments);
        writeComments(postId, nextComments);
    };

    const submitComment = (event) => {
        event.preventDefault();
        const trimmedBody = body.trim();
        const trimmedName = (currentUser?.name || name || "Anonymous").trim();

        if (!trimmedBody) {
            setError("Write a comment before posting.");
            return;
        }

        const comment = {
            id: typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
            name: trimmedName || "Anonymous",
            body: trimmedBody,
            createdAt: new Date().toISOString(),
        };

        updateComments([comment, ...comments]);
        setBody("");
        setError("");
    };

    const removeComment = (commentId) => {
        updateComments(comments.filter((comment) => comment.id !== commentId));
    };

    return (
        <section id="comments" className="mt-12 pt-8 border-t border-hairline">
            <div className="flex items-center justify-between gap-3 mb-5">
                <div>
                    <p className="text-accent text-sm font-semibold tracking-wide uppercase mb-1">Discussion</p>
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                        <MessageCircle size={22} className="text-accent" />
                        Comments
                        <span className="text-sm font-medium text-gray-dark">({comments.length})</span>
                    </h2>
                </div>
            </div>

            <form onSubmit={submitComment} className="bg-surface border border-hairline rounded-2xl p-4 sm:p-5 shadow-soft space-y-4">
                {!currentUser?.name && (
                    <Input
                        label="Name"
                        placeholder="Your name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        maxLength={60}
                    />
                )}
                <div className="w-full">
                    <label htmlFor="comment-body" className="inline-block mb-1.5 pl-1 text-sm font-medium text-gray-light">Comment</label>
                    <textarea
                        id="comment-body"
                        value={body}
                        onChange={(event) => { setBody(event.target.value); if (error) setError(""); }}
                        placeholder="Share your thoughts…"
                        rows={4}
                        maxLength={2000}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/30 placeholder:text-gray-400 resize-y min-h-28"
                    />
                </div>
                {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-gray-dark">
                        Comments are saved on this device. Connect a comments backend to share them across visitors.
                    </p>
                    <Button type="submit" bgColor="bg-accent" textColor="text-blue-dark" hoverColor="hover:bg-accent-light" className="px-4 py-2">
                        <Send size={16} /> Post comment
                    </Button>
                </div>
            </form>

            <div className="mt-6 space-y-3">
                {comments.length > 0 ? comments.map((comment) => (
                    <article key={comment.id} className="bg-surface border border-hairline rounded-xl p-4">
                        <div className="flex items-start gap-3">
                            <img src={dummyUser} alt="" className="w-9 h-9 rounded-full object-cover shrink-0 border border-hairline" />
                            <div className="flex-1 min-w-0">
                                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <p className="text-sm font-semibold text-gray-light">{comment.name || "Anonymous"}</p>
                                        {comment.createdAt && <time className="text-xs text-gray-dark">{formatCommentDate(comment.createdAt)}</time>}
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => removeComment(comment.id)}
                                        className="text-gray-dark hover:text-red-400 duration-200 cursor-pointer p-1"
                                        aria-label="Remove comment"
                                    >
                                        <Trash2 size={15} />
                                    </button>
                                </div>
                                <p className="text-sm text-gray-light leading-relaxed whitespace-pre-wrap break-words">{comment.body}</p>
                            </div>
                        </div>
                    </article>
                )) : (
                    <div className="text-center text-sm text-gray-dark border border-dashed border-hairline rounded-xl p-6">
                        No comments yet. Start the conversation.
                    </div>
                )}
            </div>
        </section>
    )
}
