import { LogoImg } from "../assets";

export default function Logo({className=""}) {
    return (
        <img src={LogoImg} alt="Codeblog logo" className={`object-contain ${className}`} />
    )
}
