export default function FailureButton({ children }) {
    return(
        <button className="bg-red-400 text-white hover:bg-red-500 border-none rounded px-3 py-1 flex justify-center items-center mx-2">
            {children}
        </button>
    )
}