import { useEffect, useRef, useState } from "react";
import type { Player } from "../Types";

function PlayPage(prop: PlayPageProps){
    const socket = useRef<WebSocket | null>(null);
    const [players, setPlayers] = useState<Player[]>([]);
    const [ready, setReady] = useState<boolean>(false);

    useEffect(() => {
        socket.current = new WebSocket(
            `wss://localhost:7009/ws?playerToken=${prop.playerToken}`
        );

        socket.current.onopen = () => {
            console.log("Connected to server!");
        };

        socket.current.onmessage = (event) => {
            console.log("Received:", event.data);

                const message = JSON.parse(event.data);

                switch (message.type) {
                    case "PlayersSnapshot":
                        console.log("Initial player list:", message.data);
                        setPlayers(message.data); //creates the list
                        break;

                    case "PlayerJoined":
                        console.log("New player joined:", message.data);
                        setPlayers(prev => [...prev, message.data]); //adds new player
                        break;
                    case "PlayerLeft":
                        setPlayers(prev =>
                            prev.filter(p => p.name !== message.data)
                        );
                        console.log("Player left the room: ", message.data);
                        break;
                    case "PlayerReadyChanged":
                        setPlayers(prev =>
                            prev.map(p =>
                                p. name === message.data.playerName
                                    ? { ...p, isReady: message.data.isReady }
                                    : p
                            )
                        );
            break;
                }
        };

        socket.current.onclose = () => {
            console.log("Disconnected");
        };

        socket.current.onerror = (error) => {
            console.log("WebSocket error:", error);
        };

        return () => {
            socket.current?.close();
            socket.current = null;
        };
    }, [prop.playerToken]); //no idea why empty array


    const sendMessage = (type: string, data?: any) => {
    if (socket.current?.readyState !== WebSocket.OPEN)
        return;

    const message = {
        Type: type,
        Data: data
    };

    socket.current.send(JSON.stringify(message));
};

    if(socket.current != null){
        socket.current.onopen = () => {
            console.log("Connected to server!");
        };
    }
    

    return <div>
        <div className="">

        </div>
        <div className="w-5/6 border-2 text-center m-auto bg-cyan-50">
            <h2>Room Code: {prop.roomCode}</h2>

            <h2 className="text-3xl">Players</h2>

            {players.map((player, index) => (
                <div key={index} className="flex justify-between p-5">
                    <h2 className="text-2xl">{player.name}</h2>

                    <span>
                        {player.isReady ? "Ready" : "Not ready"}
                    </span>
                </div>
            ))}

            <button 
                className="bg-cyan-600 text-white pl-10 pr-10 pt-4 pb-4 border-2 rounded-2xl
                hover:scale-105 mb-2 hover:duration-200"

                onClick={ () =>
                    { 
                        sendMessage("PlayerReady", {isReady: !ready});
                        setReady(!ready);
                    }}>
                Ready
            </button>

        </div>

    </div>
}

interface PlayPageProps{
    roomCode: string;
    playerName: string;
    playerToken: string;
}

export default PlayPage;