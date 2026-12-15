import { Editor } from "@tinymce/tinymce-react"
import { Controller } from "react-hook-form" // same as useRef hook
import conf from "../conf/conf"

export default function RTE({ name, control, label, defaultValue = "" }) {
    return (
        <div className="w-full">
            {label && <label htmlFor="post-content-editor" className="mb-2 inline-block text-sm font-semibold tracking-wide text-gray-light">{label}</label>}
            <Controller name={name || "content"} control={control} render={({ field: { onChange } }) => (
                <Editor
                    apiKey={conf.tinymceApi}
                    initialValue={defaultValue}
                    init={{
                        id: "post-content-editor",
                        initialValue: defaultValue, height: 500, menubar: true,
                        plugins: ["image", "advlist", "autolink", "lists", "link", "image", "charmap",
                            "preview", "anchor", "searchreplace", "visualblocks", "code", "fullscreen",
                            "insertdatetime", "media", "table", "code", "help", "wordcount", "anchor",],
                        toolbar:
                            "undo redo | blocks | image | bold italic forecolor | alignleft aligncenter bold italic forecolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent |removeformat | help",
                        content_style: "body { font-family:Helvetica,Arial,sans-serif; font-size:14px }"
                    }}
                    onEditorChange={onChange} />
            )} />
        </div>
    )
}
