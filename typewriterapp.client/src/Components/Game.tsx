
import { useState } from "react";
import type { Player } from "../Types";

interface GameProps {
    players: Player[];
    sendMessage: (type: string, data?: any) => void;
    typeText: string;
}

export default function Game(prop: GameProps) {
    const text = prop.typeText;

    const [userInput, setUserInput] = useState("");

    return (
        <div
            className="min-h-screen bg-[#15171b] flex items-center justify-center p-8"
            onClick={() => document.getElementById("typing-input")?.focus()}
        >
            <div className="max-w-4xl w-full">

                <div className="text-gray-500 text-sm mb-6">
                    Typing Test
                </div>

                <div className="font-mono text-2xl leading-relaxed whitespace-pre-wrap break-words select-none">
                    {text.split("").map((char, index) => {
                        let color = "text-gray-600";
                        let displayChar = char;

                        if (index < userInput.length) {
                            if (userInput[index] === char) {
                                color = "text-white";
                            } else {
                                color = "text-red-500";
                                displayChar = userInput[index];
                            }
                        }

                        return (
                            <span key={index} className={color}>
                                {index === userInput.length && (
                                    <span className="inline-block w-[2px] h-7 bg-cyan-400 animate-pulse align-middle -ml-[2px]" />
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
