"use client";
import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";
// Quill needs the browser `document`, so skip server rendering.
const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });
export default function RichTextEditor({
  id,
  value,
  onChange,
  placeholder,
}: {
  id: string;
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
}) {
  return (
    <div id={id} className="bg-white">
      <ReactQuill
        theme="snow"
        value={value}
        onChange={(html) => onChange(html)}
        placeholder={placeholder}
      />
    </div>
  );
}
