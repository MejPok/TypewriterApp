import { useState } from "react";
import { Button } from "../Components/Button";
import Game from "../Components/Game";

function CreatePracticeRange(){
    const [wordCount, setWordCount] = useState<number>(0);
    const [started, setStarted] = useState<boolean>(false);
    const [text, setText] = useState<string>("");

    const getWords = async() => {
        const url =
            window.location.hostname === "localhost"
                ? "https://localhost:7009"
                : "https://lukastypewriter.runasp.net";

        const response = await fetch(
            `${url}/api/session/practice?wordCount=${wordCount}`
        );

        if (!response.ok) {
            console.log(await response.text());
            return;
        }
        setText(await response.text());
        setStarted(true);
    }

    return(
        <>
        {!started ?
            <div className="w-4/6 m-auto">
                <div className="text-center">
                    <label className="text-2xl block mb-2">
                        Words count:
                    </label>
                    <input className="w-1/2 h-1/6 bg-white border-2 border-cyan-900 
                    mt-4 text-center block m-auto" placeholder="Number" type="number"
                    onChange={(e) => {setWordCount(parseInt(e.target.value))}}
                    />
                    <Button content="Create practice" onClicked={() => {
                        getWords();

                    }}/>

                </div>
            </div>
            :

            <Game typeText={text} sendMessage={() => {}} players={[]} />
        }
        </>
        
    )
}
export default CreatePracticeRange;