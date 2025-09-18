import React from 'react'
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from "@tiptap/starter-kit"
import EditorMenu from "./EditorMenu";
import Placeholder from '@tiptap/extension-placeholder'
import Heading from '@tiptap/extension-heading'
import BulletList from '@tiptap/extension-bullet-list'
import OrderedList from '@tiptap/extension-ordered-list'
import Blockquote from '@tiptap/extension-blockquote'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFloppyDisk } from "@fortawesome/free-solid-svg-icons";
import CNLogo from "../../components/CNLogo";
import './style.css'

const NotesPlugin = () => {
    const editor = useEditor({
        extensions: [
            StarterKit,
            Heading.configure({
                HTMLAttributes: {
                    class: 'tiptap-heading'
                }
            }),
            BulletList.configure({
                HTMLAttributes: {
                    class: 'tiptap-bulletList',
                },
            }),
            OrderedList.configure({
                HTMLAttributes: {
                    class: 'tiptap-orderedList',
                },
            }),
            Blockquote.configure({
                HTMLAttributes: {
                    class: 'tiptap-blockquote',
                },
            }),
            Placeholder.configure({
                placeholder: `
Take detailed notes on every lesson:

#Features
        - Save and keep track of all your notes
        - Markdown support for structured notes`,
})
        ]
    })

    const notesHandler = (note) => {
        if (note !== '<p></p>') {
            window?.parent?.postMessage({ note }, '*')
            editor.commands.clearContent(true)
        }
        else alert('Empty note!')
    }

    return (
        <div className='fixed top-0 left-0 w-full h-full z-10 bg-white flex flex-col items-center'>
            <div className="w-full">
                <EditorMenu editor={editor}/>
            </div>
            <div id='careerninja-editor-container' className="overflow-y-auto text-sm flex flex-col w-full">
                <EditorContent editor={editor} className={"rounded-b-xl p-3 flex-grow-1 h-full"} />
            </div>
            <div className='flex absolute bottom-0 align-center justify-between gap-2 bg-slate-500 w-full'>
                <div>
                    <CNLogo />
                </div>
                <div className='p-3'>
                    <button onClick={() => notesHandler(editor.getHTML())} className='bg-green-500 text-white px-2 py-1 rounded text-sm '><FontAwesomeIcon icon={faFloppyDisk} /> <span>Save</span></button>
                </div>
            </div>
        </div>
    )
}

export default NotesPlugin