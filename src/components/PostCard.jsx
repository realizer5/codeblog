import service from "../appwrite/config"
import { Link } from "react-router"
import parse from "html-react-parser"

//$id cuz of appwrite uses $ for this
const PostCard = ({ $id, title, featuredImage, content }) => {
    return (
        <Link to={`/post/${$id}`} className="group block h-full">
            <article className="flex flex-col h-full bg-surface shadow-soft border border-hairline rounded-xl overflow-hidden
                duration-300 hover:-translate-y-1 hover:shadow-lift hover:border-accent/40">
                <div className="aspect-[16/10] overflow-hidden bg-blue-dark shrink-0">
                    <img src={service.getFilePreview(featuredImage)} alt={title}
                        className="w-full h-full object-cover object-center duration-500 group-hover:scale-[1.03]"
                        loading="lazy" />
                </div>
                <div className="flex flex-col flex-1 p-4 sm:p-5">
                    <h2 className="text-lg font-bold text-gray-light mb-2 leading-snug line-clamp-2 group-hover:text-accent-light duration-200">{title}</h2>
                    <div className="post-card-content flex-1 text-sm text-gray-dark leading-relaxed line-clamp-3 break-words">
                        {parse(content || "")}
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                        Read post
                        <span aria-hidden="true" className="duration-200 group-hover:translate-x-1">&rarr;</span>
                    </span>
                </div>
            </article>
        </Link>
    )
}

export default PostCard
