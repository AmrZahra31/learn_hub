type props={
    massege:string,
    handleClick: ()=>void
    cancelhandle: ()=>void
}
export default function CloseItem({massege,handleClick, cancelhandle}:props){
    return(
        <div className="flex flex-col items-center gap-10 bg-amber-400 p-2 rounded-2xl">
            <p className="font-bold text-red-700">{massege}</p>
            <div className="flex justify-center items-center text-white gap-10">
                <button onClick={handleClick} className="px-5 py-1  bg-blue-500 rounded-xl cursor-pointer">yes</button>
                <button onClick={cancelhandle} className="px-5  py-1 bg-blue-500 rounded-xl cursor-pointer">No</button>
            </div>
        </div>
    )
}