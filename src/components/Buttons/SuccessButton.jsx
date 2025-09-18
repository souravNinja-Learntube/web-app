export default function SuccessButton({ children, onClick, disabled }) {
    return (
        <button className="bg-green-500 text-white hover:bg-green-600 border-none rounded px-3 py-1 flex justify-center items-center mx-2 disabled:bg-slate-400" onClick={onClick} disabled={!disabled}>
            {children}
        </button>
    )
}