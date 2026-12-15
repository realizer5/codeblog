import service from "../appwrite/config"
import { Link } from "react-router"
import parse from "html-react-parser"

//$id cuz of appwrite uses $ for this
const PostCard = ({ $id, title, featuredImage, content }) => {
    console.log(typeof content)
    return (
        <Link to={`/post/${$id}`} >
            <article className="group h-full overflow-hidden rounded-2xl border border-slate-light/60 bg-blue-dark shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20">
                <div className="aspect-[16/9] overflow-hidden">
                    <img src={service.getFilePreview(featuredImage)} alt="" aria-hidden="true" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <div className="p-5">
                    <p className="mb-3 text-xs font-bold uppercase tracking-[.18em] text-coral">Featured story</p>
                    <h2 className="mb-3 text-xl font-bold leading-tight text-gray-light">{title}</h2>
                    <div className="line-clamp-3 overflow-hidden text-sm leading-6 text-gray-dark">{parse(content)}</div>
                </div>
            </article>
        </Link>
    )
}

export default PostCard
