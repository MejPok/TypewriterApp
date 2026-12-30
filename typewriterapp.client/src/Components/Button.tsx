export function Button(prop: ButtonProp){
    return(
        <button
            className="
                mt-4 mx-auto
                w-full max-w-sm h-14
                rounded-lg
                bg-cyan-100
                border border-cyan-900
                text-cyan-950
                text-xl font-medium
                hover:bg-cyan-200
                transition-colors
                cursor-pointer
                block m-auto 
                hover:scale-105
            "
            onClick={prop.onClicked}
        >
            {prop.content}
        </button>
    )
}

interface ButtonProp{
    content: string;
    onClicked: () => void;
}