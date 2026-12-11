import { useEffect, useState } from "react";
import service from "../appwrite/config";
import { dummyUser } from "../assets";

export default function PostAuthor({ userId, name }) {
    const [hasProfileImage, setHasProfileImage] = useState(false);

    useEffect(() => {
        let cancelled = false;

        if (!userId) return;

        service.checkPfp(userId).then(() => {
            if (!cancelled) setHasProfileImage(true);
        }).catch(() => {
            if (!cancelled) setHasProfileImage(false);
        });

        return () => { cancelled = true; };
    }, [userId]);

    const displayName = name || "Codeblog member";
    const src = hasProfileImage && userId ? service.getProfilePreview(userId) : dummyUser;

    return (
        <div className="flex items-center gap-3 min-w-0">
            <img
                src={src}
                alt={name ? `${name}'s profile photo` : "Author profile photo"}
                className="w-11 h-11 rounded-full object-cover object-center border border-hairline bg-blue-dark shrink-0"
                onError={() => setHasProfileImage(false)}
            />
            <div className="min-w-0">
                <p className="text-sm font-semibold text-gray-light truncate">{displayName}</p>
                <p className="text-xs text-gray-dark">Writer</p>
            </div>
        </div>
    )
}
