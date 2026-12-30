
import { useState } from "react";
import { Button } from "../Components/Button";

interface JoinPageProps {
    setPageIndex: (index: number) => void;
    setRoomCode: (index: string) => void;
    setPlayerName: (index: string) => void;
    setPlayerToken: (index: string) => void;
    loggedInUser: string | null;
    playerName: string;
    roomCode: string;
}

function JoinPage(prop: JoinPageProps){
    const [error, setError] = useState<string>("");
    const [wordCount, setWordCount] = useState<number>(0);


    const createRoom = async () => {
        const url =
            window.location.hostname === "localhost"
                ? "https://localhost:7009"
                : "https://lukastypewriter.runasp.net";

        const response = await fetch(
            `${url}/api/session/createRoom?wordCount=${wordCount}`,
            {
                method: "POST",
                credentials: "include"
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
        if(!prop.loggedInUser){
            if(prop.playerName.length < 4){
                setError("Name has to be atleast four characters long");
                return;
            }
        }

        const url =
            window.location.hostname === "localhost"
                ? "https://localhost:7009"
                : "https://lukastypewriter.runasp.net";

        const name = (prop.loggedInUser ? prop.loggedInUser : prop.playerName);

        const response = await fetch(
            `${url}/api/session/joinRoom?roomCode=${code}&name=${encodeURIComponent(name)}`,
            {
                method: "POST",
                credentials: "include"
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
            {prop.loggedInUser ? <h2> Logged in as {prop.loggedInUser}</h2> : <>
                <label className="text-2xl block mb-2">
                    Name:
                </label>
                <input 
                    className="w-1/2 h-1/6 border-2
                    border-cyan-700 bg-white text-center
                    mb-4 block m-auto"
                    placeholder="Your name"
                    onChange={(e) => {prop.setPlayerName(e.target.value)}}
                />

                <div className="border-2">
                </div>
            </>}

            <div className="flex justify-between p-4">
                <div>
                    <label className="text-2xl block mb-2">
                        Join room code:
                    </label>

                    <input 
                        className="w-1/2 h-1/6 border-2
                        border-cyan-700 bg-white text-center
                        mt-4 block m-auto"
                        placeholder="Room code"
                        onChange={(e) => {prop.setRoomCode(e.target.value + "")}}
                    />

                    <Button content="Join Room" onClicked={() => {joinRoom() }}/>
                </div>
                
                <div>
                    <label className="text-2xl block mb-2">
                        Words count:
                    </label>
                    <input className="w-1/2 h-1/6 bg-white border-2 border-cyan-900 
                    mt-4 text-center block m-auto" placeholder="Number" type="number"
                    onChange={(e) => {setWordCount(parseInt(e.target.value))}}
                    />
                    <Button content="Create Room" onClicked={() => { createRoom() }}/>

                </div>

            </div >

        </div>
    </div> 
}
export default JoinPage;