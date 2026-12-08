import { Editor } from "@tinymce/tinymce-react"
import { Controller } from "react-hook-form" // same as useRef hook
import conf from "../conf/conf"

export default function RTE({ name, control, label, defaultValue = "" }) {
    return (
        <div className="w-full">
            {label && <label className="inline-block mb-1.5 pl-1 text-sm font-medium text-gray-light">{label}</label>}
            <Controller name={name || "content"} control={control} render={({ field: { onChange } }) => (
                <Editor
                    apiKey={conf.tinymceApi}
                    initialValue={defaultValue}
                    init={{
                        initialValue: defaultValue, height: 520, menubar: true,
                        placeholder: "Start writing…",
                        plugins: ["advlist", "autolink", "lists", "link", "image", "charmap",
                            "preview", "anchor", "searchreplace", "visualblocks", "code", "fullscreen",
                            "insertdatetime", "media", "table", "code", "help", "wordcount", "anchor", "quickbars", "codesample",],
                        toolbar:
                            "undo redo | blocks | bold italic underline forecolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | link image media table | blockquote codesample removeformat | fullscreen preview help",
                        content_style: `
                            body { font-family: 'Inter', Helvetica, Arial, sans-serif; font-size: 15px; line-height: 1.7; color: #1B263B; }
                            h1, h2, h3, h4 { letter-spacing: -0.01em; }
                            a { color: #B07A2C; }
                            blockquote { border-left: 3px solid #E0A458; margin-left: 0; padding-left: 1rem; color: #415A77; }
                            code { background: #EEF1F5; padding: 0.1em 0.3em; border-radius: 4px; }
                            pre { background: #0B1524; color: #E8E9E4; padding: 1rem; border-radius: 8px; }
                            img { max-width: 100%; border-radius: 8px; }
                        `
                    }}
                    onEditorChange={onChange} />
            )} />
        </div>
    )
}
