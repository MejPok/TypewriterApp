import { useEffect, useRef, useState } from "react";

function PlayPage(prop: PlayPageProps){
    const socket = useRef<WebSocket | null>(null);
    const [players, setPlayers] = useState<string[]>([]);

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
                        setPlayers(message.data.map((p: any) => p.name)); //creates the list
                        break;

                    case "PlayerJoined":
                        console.log("New player joined:", message.data);
                        setPlayers(prev => [...prev, message.data]); //adds new player
                        break;
                    case "PlayerLeft":
                        setPlayers(prev =>
                            prev.filter(p => p !== message.data)
                        );
                        console.log("Player left the room: ", message.data);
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
        type: type,
        data: data
    };

    socket.current.send(JSON.stringify(message));
};

    if(socket.current != null){
        socket.current.onopen = () => {
            console.log("Connected to server!");
        };
    }
    

    return <div>
        <div className="w-5/6 border-2 ">
            <button onClick={ () =>{ sendMessage("echo", {message: "hey"}); }}>
                test echo
            </button>
            {players.map((player, index) => (
                <div key={index}>{player}</div>
            ))}
        </div>

    </div>
}

interface PlayPageProps{
    roomCode: string;
    playerName: string;
    playerToken: string;
}

export default PlayPage;