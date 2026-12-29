import { useState, useEffect, useRef } from "react";
import type { Player } from "../Types";

interface GameProps {
    players: Player[];
    sendMessage: (type: string, data?: any) => void;
    typeText: string;
}

export default function Game(prop: GameProps) {
    const [completed, setCompleted] = useState<boolean>(false);
    const text = prop.typeText;


    const [userInput, setUserInput] = useState("");

    const startTime = useRef<number | null>(null);
    const [wpm, setWpm] = useState(0);

    function calculateWpm(charactersTyped: number) {
        if (startTime.current === null) return;

        const elapsedMinutes = (Date.now() - startTime.current) / 60000;

        if (elapsedMinutes <= 0) return;

        setWpm(Math.round(charactersTyped / 5 / elapsedMinutes));
    }

    useEffect(() => {
    const interval = setInterval(() => {
        const correctCharacters = userInput.split("").filter(
            (char, index) => char === text[index]
        ).length;

        const progress = (correctCharacters / text.length) * 100;
        calculateWpm(correctCharacters);
        console.log("Progress:",  progress);

        if(!completed){
            prop.sendMessage("UpdateProgress", {
                progress: progress
            });
        }
        
        if(Math.round(progress) == 100){
            setCompleted(true);
        }
    }, 200);

    return () => clearInterval(interval);
}, [userInput, text, prop.sendMessage]);

    
    return (
        <div
            className="min-h-screen bg-[#15171b] flex items-center justify-center p-8"
            onClick={() => document.getElementById("typing-input")?.focus()}
        >
            <div className="max-w-4xl w-full">
                <div className="text-white">
                    {prop.players.map((player, index) => (
                        <div key={index} className="flex justify-between p-5">
                            {player.completed ? <h2>{player.finishedOrder}</h2> : <></>}
                            
                            <h2 className="text-2xl">{player.name}</h2>
                            <h2> progress: {Math.round( player.progress) } %</h2>
                        </div> 
                    ))}
                </div>

                <div className="text-gray-500 text-sm mb-6">
                    Typing Test
                </div>

                

                <div className="font-mono text-2xl leading-relaxed whitespace-pre-wrap wrap-break-word select-none">
                    {text.split("").map((char, index) => {
                        let color = "text-gray-600";
                        let displayChar = char;

                        if (index < userInput.length) {
                            if (userInput[index] === char) {
                                color = "text-white";
                            } else {
                                color = "text-red-500";
                                displayChar = userInput[index] === " " ? "_" : userInput[index];
                            }
                        }

                        return (
                            <span key={index} className={color}>
                                {index === userInput.length && (
                                    <span className="inline-block w-0.5 h-7 bg-cyan-400 animate-pulse align-middle -ml-0.5" />
                                )}
                                {displayChar}
                            </span>
                        );
                    })}

                    {userInput.length === text.length && (
                        <span className="text-green-400"> ✓</span>
                    )}
                </div>

                <input
                    id="typing-input"
                    autoFocus
                    value={userInput}
                    onChange={(e) => {
                        if (e.target.value.length <= text.length) {
                            setUserInput(e.target.value);
                        }
                    }}
                    className="absolute opacity-0 -z-10"
                />

            </div>
        </div>
    );
}
