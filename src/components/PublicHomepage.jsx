import { useNavigate } from 'react-router';
import { Container, Button } from '.'
import {
    PenLine, ImageUp, Code, Sparkles, Clock, Share2,
    Rocket, BookText, FileCode, NotebookPen, Globe, Check,
    ArrowRight, FileText, MessageCircle
} from 'lucide-react';

const features = [
    {
        title: "A writing studio, not a blank box",
        text: "A clean rich-text editor with headings, lists, links, quotes, images and more. No markdown gymnastics — just start writing.",
        icon: <PenLine />
    },
    {
        title: "Images, GIFs & media",
        text: "Attach a cover image in PNG, JPG, JPEG or GIF, and include images, GIFs or embedded media in your post. Covers are served from your own storage.",
        icon: <ImageUp />
    },
    {
        title: "Made for technical writing",
        text: "Share code snippets, tutorials, changelogs and documentation alongside prose. Posts render with readable, styled formatting.",
        icon: <Code />
    },
    {
        title: "Polished posts in minutes",
        text: "Clean reading layout, responsive design, automatic URL slugs and titles that look good on any screen.",
        icon: <Sparkles />
    },
    {
        title: "Drafts & publishing",
        text: "Save work as a draft, publish when it's ready, and edit anything at any time. Flip a post between active and inactive.",
        icon: <Clock />
    },
    {
        title: "Share what you make",
        text: "Every post gets its own clean link. Share it anywhere — no audience, algorithm, or noise standing in your way.",
        icon: <Share2 />
    },
    {
        title: "A place for discussion",
        text: "Every post includes a comments area. Local comments work out of the box; shared comments across visitors can connect to a comments backend.",
        icon: <MessageCircle />
    },
];

const steps = [
    { title: "Create your account", text: "Sign up in seconds with just your name, email and password.", icon: <Rocket /> },
    { title: "Write & add images", text: "Draft in the rich editor, attach a cover, and insert images or code.", icon: <PenLine /> },
    { title: "Publish & share", text: "Publish your post and share its link. Come back to edit whenever.", icon: <Share2 /> },
];

const useCases = [
    { title: "Developer blogs", icon: <Code /> },
    { title: "Changelogs & release notes", icon: <FileCode /> },
    { title: "Tutorials & docs", icon: <BookText /> },
    { title: "Notes & essays", icon: <NotebookPen /> },
    { title: "Project write-ups", icon: <FileText /> },
    { title: "Product updates", icon: <Globe /> },
];

const faqs = [
    {
        question: "Can I save unfinished posts?",
        answer: "Yes. Keep a post inactive as a draft, then switch it to active when you're ready to publish.",
    },
    {
        question: "What kind of images can I use?",
        answer: "Cover images can be PNG, JPG, JPEG or GIF. Rich posts can include images, GIFs, embedded media, links, lists, quotes, tables and code.",
    },
    {
        question: "Can I edit or remove a post?",
        answer: "Yes. Authors can edit their own posts, change publishing status, replace cover images, or delete posts.",
    },
    {
        question: "Are comments shared with other readers?",
        answer: "The comments interface is built in. Local comments are saved in each reader's browser; shared, persistent comments require a comments collection on the backend.",
    },
    {
        question: "Is there a place to see only my writing?",
        answer: "Yes. Signed-in writers have a My posts section with published posts, drafts, filters, counts, editing and viewing.",
    },
];

export default function PublicHomepage() {
    const navigate = useNavigate();

    return (
        <div className="w-full">
            {/* ------------------------------ Hero ------------------------------ */}
            <section className="relative overflow-hidden">
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_30rem_at_50%_-10%,rgba(224,164,88,0.12),transparent),radial-gradient(40rem_30rem_at_80%_30%,rgba(65,90,119,0.25),transparent)]" />
                <Container className="py-14 sm:py-20 lg:py-24">
                    <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
                        <div className="space-y-6 max-w-xl">
                            <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-accent-light">
                                <Sparkles size={14} /> Simple, beautiful blogging
                            </span>
                            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight leading-[1.08]">
                                Write better. <span className="text-accent">Share wider.</span>
                            </h1>
                            <p className="text-lg text-gray-dark leading-relaxed">
                                Codeblog is a fast, distraction-free blogging platform. Rich editing,
                                image uploads, clean publishing — focus on what matters most: <em className="text-gray-light not-italic font-medium">your words</em>.
                            </p>
                            <div className="flex flex-wrap items-center gap-3 pt-2">
                                <Button onClick={() => navigate("/signup")} className="px-5 py-2.5" bgColor="bg-accent" textColor="text-blue-dark" hoverColor="hover:bg-accent-light">
                                    Start writing <ArrowRight size={18} />
                                </Button>
                                <Button onClick={() => navigate("/login")} className="px-5 py-2.5">
                                    Sign in
                                </Button>
                            </div>
                            <p className="text-sm text-gray-dark">
                                No noise. No clutter. Just a calm place for your ideas.
                            </p>
                        </div>
                        <div className="relative">
                            <div className="absolute -inset-4 rounded-3xl bg-accent/10 blur-2xl -z-10" />
                            <img
                                src="https://images.pexels.com/photos/414548/pexels-photo-414548.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                                alt="A writer's desk with notebook, pen and laptop"
                                className="rounded-2xl object-cover w-full shadow-lift border border-hairline aspect-[4/3] lg:aspect-[5/4]"
                            />
                        </div>
                    </div>
                </Container>
            </section>

            {/* ----------------------------- Features ----------------------------- */}
            <section id="features" className="py-14 sm:py-20 border-t border-hairline bg-blue-dark/50">
                <Container>
                    <div className="max-w-2xl mb-10">
                        <p className="text-accent text-sm font-semibold tracking-wide uppercase mb-3">Why Codeblog</p>
                        <h2 className="text-3xl sm:text-4xl font-bold">Everything you need to write and publish</h2>
                        <p className="mt-4 text-gray-dark leading-relaxed">
                            Codeblog keeps the essentials and gets out of your way. No bloated dashboards,
                            no confusing settings — just a good editor and a clean result.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                        {features.map((feature) => (
                            <div key={feature.title}
                                className="group bg-surface border border-hairline rounded-xl p-6 hover:border-accent/40 hover:bg-surface-hover duration-200">
                                <div className="inline-flex bg-blue-light border border-hairline rounded-xl p-3 text-accent group-hover:scale-105 duration-200">
                                    {feature.icon}
                                </div>
                                <h3 className="mt-4 text-lg font-bold text-gray-light">{feature.title}</h3>
                                <p className="mt-2 text-sm text-gray-dark leading-relaxed">{feature.text}</p>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>

            {/* ---------------------------- How it works ---------------------------- */}
            <section id="how-it-works" className="py-14 sm:py-20 border-t border-hairline">
                <Container>
                    <div className="max-w-2xl mb-10">
                        <p className="text-accent text-sm font-semibold tracking-wide uppercase mb-3">How it works</p>
                        <h2 className="text-3xl sm:text-4xl font-bold">From blank page to published in three steps</h2>
                    </div>
                    <ol className="grid md:grid-cols-3 gap-6">
                        {steps.map((step, index) => (
                            <li key={step.title} className="relative bg-surface border border-hairline rounded-xl p-6">
                                <span className="absolute top-4 right-4 text-4xl font-bold text-blue-light select-none">{`0${index + 1}`}</span>
                                <div className="inline-flex bg-blue-light border border-hairline rounded-xl p-3 text-accent">
                                    {step.icon}
                                </div>
                                <h3 className="mt-4 text-lg font-bold text-gray-light">{step.title}</h3>
                                <p className="mt-2 text-sm text-gray-dark leading-relaxed">{step.text}</p>
                            </li>
                        ))}
                    </ol>
                </Container>
            </section>

            {/* ----------------------------- Use cases ----------------------------- */}
            <section className="py-14 sm:py-20 border-t border-hairline bg-blue-dark/50">
                <Container>
                    <div className="max-w-2xl mb-10">
                        <p className="text-accent text-sm font-semibold tracking-wide uppercase mb-3">What you can write</p>
                        <h2 className="text-3xl sm:text-4xl font-bold">One platform, many kinds of posts</h2>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                        {useCases.map((useCase) => (
                            <div key={useCase.title}
                                className="flex items-center gap-3 bg-surface border border-hairline rounded-xl px-4 py-4 hover:border-accent/40 duration-200">
                                <span className="text-accent shrink-0">{useCase.icon}</span>
                                <span className="text-sm font-medium text-gray-light leading-snug">{useCase.title}</span>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>

            {/* ------------------------------- About ------------------------------- */}
            <section className="py-14 sm:py-20 border-t border-hairline">
                <Container>
                    <div className="bg-surface border border-hairline rounded-2xl p-6 sm:p-10 shadow-soft">
                        <div className="flex items-center gap-3 mb-8">
                            <span className="text-accent"><Sparkles /></span>
                            <h2 className="text-lg font-bold border-l-2 border-accent/50 pl-3 -ml-3 text-gray-light">Built for writers</h2>
                        </div>
                        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
                            <img
                                src="https://images.pexels.com/photos/4240505/pexels-photo-4240505.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                                alt="Person reading on a laptop"
                                className="rounded-xl object-cover w-full lg:w-1/2 shadow-soft border border-hairline aspect-[4/3]"
                                loading='lazy'
                            />
                            <div className="flex-1">
                                <h3 className="text-2xl sm:text-3xl font-bold leading-snug">
                                    Create, share, and inspire — without the busywork
                                </h3>
                                <p className="mt-4 text-gray-dark leading-relaxed">
                                    Welcome to <strong className="text-gray-light">Codeblog</strong>. Whether you&apos;re
                                    sharing what you learned this week, documenting a project, or publishing longer
                                    essays, our easy-to-use tools help you go from idea to published post in minutes.
                                    Bring your own voice; we&apos;ll handle the polish.
                                </p>
                                <ul className="mt-5 space-y-2.5 text-sm text-gray-light">
                                    {["Write in a clean, familiar editor", "Add images and rich formatting", "Publish, then keep improving"].map((item) => (
                                        <li key={item} className="flex items-center gap-2.5">
                                            <Check size={16} className="text-accent shrink-0" /> {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* --------------------------------- FAQ --------------------------------- */}
            <section id="faq" className="py-14 sm:py-20 border-t border-hairline">
                <Container className="max-w-4xl">
                    <div className="max-w-2xl mb-10">
                        <p className="text-accent text-sm font-semibold tracking-wide uppercase mb-3">Questions</p>
                        <h2 className="text-3xl sm:text-4xl font-bold">A quick look at what Codeblog can do</h2>
                        <p className="mt-4 text-gray-dark leading-relaxed">
                            The essentials are simple. Here are answers to the questions writers usually ask first.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                        {faqs.map((faq) => (
                            <details key={faq.question} className="group bg-surface border border-hairline rounded-xl p-5 hover:border-accent/40 duration-200">
                                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-semibold text-gray-light">
                                    {faq.question}
                                    <span className="text-accent transition-transform duration-200 group-open:rotate-45" aria-hidden="true">+</span>
                                </summary>
                                <p className="mt-3 text-sm text-gray-dark leading-relaxed">{faq.answer}</p>
                            </details>
                        ))}
                    </div>
                </Container>
            </section>

            {/* ---------------------------- Final call to action ---------------------------- */}
            {/* ---------------------------- Final call to action ---------------------------- */}
            <section className="py-14 sm:py-20 border-t border-hairline bg-blue-dark/50">
                <Container className="max-w-3xl text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold">Your first post takes less than a minute.</h2>
                    <p className="mt-4 text-gray-dark leading-relaxed">
                        Create your account, write something true, and share it. You can edit, unpublish,
                        or delete your own posts, anytime.
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                        <Button onClick={() => navigate("/signup")} className="px-6 py-3" bgColor="bg-accent" textColor="text-blue-dark" hoverColor="hover:bg-accent-light">
                            Create your account <ArrowRight size={18} />
                        </Button>
                        <Button onClick={() => navigate("/login")} className="px-6 py-3">
                            Sign in
                        </Button>
                    </div>
                </Container>
            </section>
        </div>
    )
}
