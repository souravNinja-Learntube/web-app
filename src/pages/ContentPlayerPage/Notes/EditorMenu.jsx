import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBold, faCode, faItalic, faStrikethrough, faParagraph, faListDots, faListNumeric, faQuoteLeft, faUndo, faRedo } from "@fortawesome/free-solid-svg-icons";
import { useDispatch, useSelector } from "react-redux";
import { createNotes } from "../../../redux/actions/contentPayer";
import { useNavigate } from "react-router-dom";
import { editNote as editCurrentNote } from "../../../redux/actions/contentPayer";

export default function EditorMenu({ editNoteData, setEditNote, editNote, editor, videoProgressTime, lesson_id, user_id, setNotesData, getSecondsFromLocalString }) {

    const dispatch = useDispatch()
    const user_token = useSelector(store => store?.authentication?.user_token)
    const navigate = useNavigate()

    // function notesHandler(currentNotesData) {
    //     if (user_token) {
    //         const videoTime = getSecondsFromLocalString(videoProgressTime)

    //         const newNote = { timestamp: videoTime, note: currentNotesData, lesson_id, user_id }

    //         dispatch(createNotes(newNote, successObj => {
    //             setNotesData(successObj)
    //             editor.commands.clearContent(true)
    //         }))
    //     }
    //     else {
    //         navigate('/login')
    //     }
    // }

    // function editNoteHandler(editedNote, item) {
    //     dispatch(editCurrentNote(user_id, lesson_id, item?.id, editedNote, item.timestamp, successObj => {
    //         setNotesData(successObj.notes)
    //         editor.commands.clearContent(true)
    //         setEditNote(false)
    //     }))
    // }

    return (
        <div className=" border-slate-300 p-1 text-xs md:text-base">
            <button onClick={() => editor.chain().focus().toggleBold().run()} className={`${editor?.isActive('bold') ? 'bg-black text-white' : ""} hover:bg-black hover:text-white px-1 md:px-3 py-0.5 rounded mx-0.5`}><FontAwesomeIcon icon={faBold} /></button>
            <button onClick={() => editor.chain().focus().toggleItalic().run()} className={`${editor?.isActive('italic') ? 'bg-black text-white' : ""} hover:bg-black hover:text-white px-1 md:px-3 py-0.5 rounded mx-0.5`}><FontAwesomeIcon icon={faItalic} /></button>
            <button onClick={() => editor.chain().focus().toggleStrike().run()} className={`${editor?.isActive('strike') ? 'bg-black text-white' : ""} hover:bg-black hover:text-white px-1 md:px-3 py-0.5 rounded mx-0.5`}><FontAwesomeIcon icon={faStrikethrough} /></button>
            <button onClick={() => editor.chain().focus().toggleCodeBlock().run()} className={`${editor?.isActive('codeBlock') ? 'bg-black text-white' : ""} hover:bg-black hover:text-white px-1 md:px-3 py-0.5 rounded mx-0.5`}><FontAwesomeIcon icon={faCode} /></button>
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
            {/* {editNote ?
                <div className="flex">
                    <button onClick={() => editNoteHandler(editor.getHTML(), editNoteData)} className={`bg-cn_green text-white px-1 md:px-3 py-0.5 rounded mt-2 md:mx-4 mx-2 text-xs md:text-base disabled:bg-slate-400 block`} disabled={editor?.state?.doc?.textContent.trim()?.length === 0}>Edit Note</button>
                    <button onClick={() => { setEditNote(false); editor.commands.clearContent(true) }} className={`bg-white border border-cn_green px-1 md:px-3 py-0.5 rounded mt-2 mx-2 md:mx-4 text-xs md:text-base block`}>Cancel</button>
                </div>
                : <button onClick={() => notesHandler(editor.getHTML())} className={`bg-orange-500 text-white px-1 md:px-3 py-0.5 rounded mt-2 md:mx-4 text-xs md:text-base disabled:bg-slate-400 block`} disabled={editor?.state?.doc?.textContent.trim()?.length === 0}>Save ({videoProgressTime})</button>
            } */}
        </div>
    )
}