import { useNavigate } from 'react-router';
import { Container, Button, HomeCard, Logo } from '.'
import { FileCode, ImageUp, FilePenLine, BookText, GlobeLock } from 'lucide-react';

export default function PublicHomepage() {
    const items = [
        { text: "Easy To Use and Navigate Layout", icon: <FileCode /> },
        { text: "Integrate Images & gifs in your blogs", icon: <ImageUp /> },
        { text: "Built-in Text Editor to write Beautifull blog", icon: <FilePenLine /> },
        { text: "Write Documentation of Your Code with Ease", icon: <BookText /> },
        { text: "Write your Private blogs that only you can Read", icon: <GlobeLock /> }
    ];
    const navigate = useNavigate();
    return (
        <Container className="w-full py-10 sm:py-16">
            <div className="relative overflow-hidden rounded-[2rem] bg-blue-dark p-7 text-gray-light shadow-2xl shadow-blue-dark/15 sm:p-12 lg:min-h-[28rem]">
                <div className="relative z-10 max-w-2xl space-y-6 lg:pt-8">
                    <p className="text-sm font-bold uppercase tracking-[.22em] text-coral">A calmer place to publish</p>
                    <h1 className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">Ideas worth reading deserve a beautiful home.</h1>
                    <p className="max-w-lg text-base leading-7 text-gray-light/75 sm:text-lg">Codeblog gives thoughtful writers and developers a simple space to share notes, stories, and work in progress.</p>
                    <Button onClick={() => navigate("/signup")}>Sign up</Button>
                </div>
                <img src="https://images.pexels.com/photos/414548/pexels-photo-414548.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Notebook and coffee on a desk"
                    className="absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-screen" />
            </div>
            <div className="mt-20 space-y-8 px-1" >
                <div className="text-center">
                    <p className="mb-3 text-sm font-bold uppercase tracking-[.2em] text-coral">Made for focus</p>
                    <h2 className="text-3xl font-bold tracking-tight md:text-5xl">Everything you need to tell the story.</h2>
                    <p className="mx-auto mt-5 max-w-3xl leading-7 text-gray-dark md:text-lg">Write without distractions, shape your ideas with a rich editor, and share your work with a community that values good thinking.</p>
                </div>
                <div className="flex flex-col gap-6 md:flex-row">
                    <div className='grid grid-cols-1 md:grid-cols-2 flex-1 gap-2'>
                        <HomeCard items={items} />
                    </div>
                    <div className="flex-1 my-auto">
                        <img src="https://images.pexels.com/photos/1049764/pexels-photo-1049764.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="cat-laptop"
                            className="h-full rounded-2xl object-cover shadow-lg w-full" loading='lazy' />
                    </div>
                </div>
            </div>
            <div className="mt-20 rounded-[2rem] bg-blue-dark p-6 sm:p-10">
                <div className="flex items-center">
                    <Logo className="w-8" />
                    <h2 className="text-lg font-bold ml-2 pl-2 border-l-2 border-slate-light text-gray-light">About</h2>
                </div>
                <div className="mt-4 px-1 flex flex-wrap lg:flex-nowrap gap-4 text-gray-light">
                    <img src="https://images.pexels.com/photos/4240505/pexels-photo-4240505.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="girl with laptop"
                        className="rounded-xl object-cover lg:max-h-100 md:max-h-100 shadow mx-auto" loading='lazy' />
                    <div>
                        <h3 className="text-2xl sm:text-3xl font-semibold mt-2 lg:mt-10">Create, Share, and Inspire &ndash; The Easiest Way to Build and Publish Your Blog in Minutes</h3>
                        <p className="mt-2">Welcome to <strong>Codeblog</strong>, the ultimate platform for creating and sharing your blog in just a few clicks. Whether you're a beginner or an experienced writer, our easy-to-use tools allow you to build a stunning blog in no time. With simple customization options and fast publishing, you can focus on what truly matters—sharing your ideas with the world!</p>
                    </div>
                </div>
            </div>
        </Container>
    )
}

