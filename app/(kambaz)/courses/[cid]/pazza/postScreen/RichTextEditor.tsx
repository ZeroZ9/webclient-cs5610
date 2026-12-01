"use client";

import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Placeholder } from "@tiptap/extensions";
import {
  FaBold,
  FaCode,
  FaItalic,
  FaListOl,
  FaListUl,
  FaQuoteRight,
  FaStrikethrough,
} from "react-icons/fa";
import { richTextClasses } from "../viewModels/shared/sanitize";
import "./richText.css";

// Rich Text Editor (RTE) built on TipTap. Reused later for answers.
// value/onChange work like a normal input, but the value is HTML.
export default function RichTextEditor({
  id,
  value,
  onChange,
  label = "Details",
  placeholder = "",
  invalid = false,
}: {
  id: string;
  label?: string;
  placeholder?: string;
  value: string;
  onChange: (html: string) => void;
  invalid?: boolean;
}) {
  const editor = useEditor({
    extensions: [StarterKit, Placeholder.configure({ placeholder })],
    content: value,
    // Next.js renders on the server first; let TipTap wait for the browser
    immediatelyRender: false,
    editorProps: {
      attributes: {
        id,
        "aria-label": label,
        class: `min-h-40 px-3 py-2 focus:outline-none ${richTextClasses}`,
      },
    },
    // An empty editor still contains "<p></p>"; report "" so "required" checks work
    onUpdate: ({ editor }) => onChange(editor.isEmpty ? "" : editor.getHTML()),
  });

  // Which toolbar buttons are active at the cursor (re-renders only when these change)
  const active = useEditorState({
    editor,
    selector: ({ editor }) =>
      editor
        ? {
            bold: editor.isActive("bold"),
            italic: editor.isActive("italic"),
            strike: editor.isActive("strike"),
            code: editor.isActive("code"),
            bulletList: editor.isActive("bulletList"),
            orderedList: editor.isActive("orderedList"),
            blockquote: editor.isActive("blockquote"),
          }
        : null,
  });

  const buttons = [
    {
      key: "bold",
      label: "Bold",
      icon: <FaBold />,
      run: () => editor?.chain().focus().toggleBold().run(),
    },
    {
      key: "italic",
      label: "Italic",
      icon: <FaItalic />,
      run: () => editor?.chain().focus().toggleItalic().run(),
    },
    {
      key: "strike",
      label: "Strikethrough",
      icon: <FaStrikethrough />,
      run: () => editor?.chain().focus().toggleStrike().run(),
    },
    {
      key: "code",
      label: "Code",
      icon: <FaCode />,
      run: () => editor?.chain().focus().toggleCode().run(),
    },
    {
      key: "bulletList",
      label: "Bulleted list",
      icon: <FaListUl />,
      run: () => editor?.chain().focus().toggleBulletList().run(),
    },
    {
      key: "orderedList",
      label: "Numbered list",
      icon: <FaListOl />,
      run: () => editor?.chain().focus().toggleOrderedList().run(),
    },
    {
      key: "blockquote",
      label: "Quote",
      icon: <FaQuoteRight />,
      run: () => editor?.chain().focus().toggleBlockquote().run(),
    },
  ] as const;

  return (
    <div
      className={`overflow-hidden rounded border bg-white ${
        invalid ? "border-red-600" : "border-neutral-300"
      }`}
    >
      <div
        role="toolbar"
        aria-label="Formatting"
        className="flex flex-wrap gap-1 border-b border-neutral-200 bg-neutral-50 px-2 py-1"
      >
        {buttons.map((button) => (
          <button
            key={button.key}
            type="button"
            onClick={button.run}
            disabled={!editor}
            aria-label={button.label}
            title={button.label}
            aria-pressed={!!active?.[button.key]}
            className={`rounded p-1.5 text-sm ${
              active?.[button.key]
                ? "bg-neutral-300 text-neutral-900"
                : "text-neutral-600 hover:bg-neutral-200"
            }`}
          >
            {button.icon}
          </button>
        ))}
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}
