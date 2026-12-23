import { useEffect, useRef } from "react";

function PlayPage(prop: PlayPageProps){
    const socket = useRef<WebSocket | null>(null);

    useEffect(() => {
        socket.current = new WebSocket(
            `ws://localhost:7009/ws?playerToken=${prop.playerToken}`);

        return () => {
            socket.current?.close();
        };


    }, []); //no idea why empty array

    return <div>
        <div className="w-5/6 border-2 ">

        </div>

    </div>
}

interface PlayPageProps{
    roomCode: string;
    playerName: string;
    playerToken: string;
}

export default PlayPage;