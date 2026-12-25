
import { useState } from "react";

interface JoinPageProps {
    setPageIndex: (index: number) => void;
    setRoomCode: (index: string) => void;
    setPlayerName: (index: string) => void;
    setPlayerToken: (index: string) => void;
    playerName: string;
    roomCode: string;
}

function JoinPage(prop: JoinPageProps){
    const [error, setError] = useState<string>("");

    const createRoom = async () => {
        if(prop.playerName.length < 4){
            setError("Name has to be atleast four characters long");
            return;
        }

        const response = await fetch(
            "https://lukastypewriter.runasp.net/api/session/createRoom",
            {
                method: "POST"
            }
        );

        if (!response.ok) {
            console.log(await response.text());
            setError(await response.text());
            return;
        }

        const newRoomCode = await response.json();

        prop.setRoomCode(String(newRoomCode));

        console.log("Created room:", newRoomCode);

        await joinRoom(String(newRoomCode));
    };

    const joinRoom = async (code: string = prop.roomCode) => {
        if(prop.playerName.length < 4){
            setError("Name has to be atleast four characters long");
            return;
        }

        const response = await fetch(
            `https://lukastypewriter.runasp.net/api/session/joinRoom?roomCode=${code}&name=${encodeURIComponent(prop.playerName)}`,
            {
                method: "POST"
            }
        );

        if (!response.ok) {
            const error = await response.text();
            console.log(error);
            setError("Coudnt find a valid room");
            return;
        }

        prop.setPlayerToken(await response.text());

        console.log("Successfully joined!");
        prop.setPageIndex(2);

    };

    return <div className="mt-6">
        <div 
        className="text-center content-center w-1/2 m-auto
         bg-cyan-50 border-2 p-4"
        >
            <label className="text-2xl block">
                Name:
            </label>
            <input 
                className="w-1/2 h-1/6 border-2
                 border-cyan-700 bg-white text-center
                 mb-4"
                onChange={(e) => {prop.setPlayerName(e.target.value)}}
            />

            <label className="text-2xl block">
                Join room code:
        </label>

        <input 
                className="w-1/2 h-1/6 border-2
                 border-cyan-700 bg-white text-center
                 mb-4 "
                onChange={(e) => {prop.setRoomCode(e.target.value + "")}}
        />

        <button
            className="
                mt-2 mx-auto
                w-full max-w-sm h-14
                rounded-lg
                bg-cyan-100
                border border-cyan-900
                text-cyan-950
                text-xl font-medium
                hover:bg-cyan-200
                transition-colors
                cursor-pointer
                mb-10
            "
            onClick={() => { joinRoom(); }}

        >
            Join Room
        </button>

        <div className="border-2">

        </div>
        <button
            className="
                mt-6 mx-auto
                w-full max-w-sm h-14
                rounded-lg
                bg-cyan-100
                border border-cyan-900
                text-cyan-950
                text-xl font-medium
                hover:bg-cyan-200
                transition-colors
                cursor-pointer
                

            "
            onClick={() => { createRoom(); }}
        >
            Create Room
        </button>

        <h2 className="text-red-500 text-2xl font-sans">
            {error}
        </h2>
        </div>
    </div> 
}
export default JoinPage;