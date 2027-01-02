import { Button } from "../Components/Button";
import typeShowcase from "../images/typingShowcase.png";


function MainPage(prop: MainPageProps) {
    return <div className="text-center">
        <h1 className="text-5xl"> Welcome to lukasprograms typewriter!</h1>
        
        <button
            onClick={() => prop.setPageIndex(1)}
            className="
                mt-10 mx-auto
                w-full max-w-sm h-14
                rounded-lg
                bg-cyan-100
                border border-cyan-900
                text-cyan-950
                text-xl font-medium
                hover:bg-cyan-200
                transition-colors
                cursor-pointer
                duration-500
                hover:scale-125
            "
        >
            Play
        </button>

        <Button content="Practice" onClicked={() => {prop.setPageIndex(11)}}/>

        <h1 className="mt-10">
            <b>Race</b> your friends today and win! Compare your typing <b>speed</b>!
        </h1>

        <div className="grid-rows-3 grid-cols-2 w-full">
            <img src={typeShowcase}  className="w-2/5 m-2 ml-15 border-4 border-white inline-block"/>

            <div className="inline-block text-center">
                <h1 className="font-bold"> Compare your speed!</h1>
                <h2> Any number of words....</h2>
            </div>

            

        </div>


    </div>
}

interface MainPageProps {
    setPageIndex: (index: number) => void;
}
export default MainPage;