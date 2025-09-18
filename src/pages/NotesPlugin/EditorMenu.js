import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBold, faItalic, faStrikethrough, faParagraph, faListDots, faListNumeric, faQuoteLeft, faUndo, faRedo } from "@fortawesome/free-solid-svg-icons";

const EditorMenu = ({ editor }) => {
    return (
        <div className="border-b-2 border-t-2 p-2 border-slate-300 text-xs">
            <button title='Bold' onClick={() => editor.chain().focus().toggleBold().run()} className={`${editor?.isActive('bold') ? 'bg-black text-white' : ""} hover:bg-black hover:text-white px-1 md:px-3 py-0.5 rounded mx-0.5`}><FontAwesomeIcon icon={faBold} /></button>
            <button title='Italics' onClick={() => editor.chain().focus().toggleItalic().run()} className={`${editor?.isActive('italic') ? 'bg-black text-white' : ""} hover:bg-black hover:text-white px-1 md:px-3 py-0.5 rounded mx-0.5`}><FontAwesomeIcon icon={faItalic} /></button>
            <button title='Underline' onClick={() => editor.chain().focus().toggleStrike().run()} className={`${editor?.isActive('strike') ? 'bg-black text-white' : ""} hover:bg-black hover:text-white px-1 md:px-3 py-0.5 rounded mx-0.5`}><FontAwesomeIcon icon={faStrikethrough} /></button>
            <span className="border-l-2 border-l-gray-300 mx-2 "></span>
            <button onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} className={`${editor?.isActive('heading', { level: 1 }) ? 'bg-black text-white' : ""} hover:bg-black hover:text-white px-1 md:px-3 py-0.5 rounded mx-0.5 font-bold`}>H1</button>
            <button onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} className={`${editor?.isActive('heading', { level: 2 }) ? 'bg-black text-white' : ""} hover:bg-black hover:text-white px-1 md:px-3 py-0.5 rounded mx-0.5 font-bold`}>H2</button>
            <button onClick={() => editor.chain().focus().setParagraph().run()} className={`${editor?.isActive('paragraph') ? 'bg-black text-white' : ""} hover:bg-black hover:text-white px-1 md:px-3 py-0.5 rounded mx-0.5`}><FontAwesomeIcon icon={faParagraph} /></button>
            <span className="border-l-2 border-l-gray-300 mx-2 "></span>
            <button onClick={() => editor.chain().focus().toggleBulletList().run()} className={`${editor?.isActive('bulletList') ? 'bg-black text-white' : ""} hover:bg-black hover:text-white px-1 md:px-3 py-0.5 rounded mx-0.5`}><FontAwesomeIcon icon={faListDots} /></button>
            <button onClick={() => editor.chain().focus().toggleOrderedList().run()} className={`${editor?.isActive('orderedList') ? 'bg-black text-white' : ""} hover:bg-black hover:text-white px-1 md:px-3 py-0.5 rounded mx-0.5`}><FontAwesomeIcon icon={faListNumeric} /></button>
            <button onClick={() => editor.chain().focus().toggleBlockquote().run()} className={`${editor?.isActive('blockquote') ? 'bg-black text-white' : ""} hover:bg-black hover:text-white px-1 md:px-3 py-0.5 rounded mx-0.5`}><FontAwesomeIcon icon={faQuoteLeft} /></button>
            <button onClick={() => editor.chain().focus().setHorizontalRule().run()} className={`hover:bg-black hover:text-white px-1 md:px-3 py-0.5 rounded mx-0.5 font-bold`}>Hr</button>
            <span className="border-l-2 border-l-gray-300 mx-2 "></span>
            <button onClick={() => editor.chain().focus().undo().run()} className={`${editor?.isActive('undo') ? 'bg-black text-white' : ""} hover:bg-black hover:text-white px-1 md:px-3 py-0.5 rounded mx-0.5`}><FontAwesomeIcon icon={faUndo} /></button>
            <button onClick={() => editor.chain().focus().redo().run()} className={`${editor?.isActive('redo') ? 'bg-black text-white' : ""} hover:bg-black hover:text-white px-1 md:px-3 py-0.5 rounded mx-0.5`}><FontAwesomeIcon icon={faRedo} /></button>
        </div>
    )
}

export default EditorMenu