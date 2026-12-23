import { useEffect, useRef } from "react";

function PlayPage(prop: PlayPageProps){
    const socket = useRef<WebSocket | null>(null);

    useEffect(() => {
        socket.current = new WebSocket(
            `wss://localhost:7009/ws?playerToken=${prop.playerToken}`
        );

        socket.current.onopen = () => {
            console.log("Connected to server!");
        };

        socket.current.onmessage = (event) => {
            console.log("Received:", event.data);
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

    if(socket.current != null){
        socket.current.onopen = () => {
            console.log("Connected to server!");
        };
    }
    
    const sendMessage = () => {
        if (socket.current?.readyState === WebSocket.OPEN) {
            socket.current.send("Hello from React!");
        }
    };

    return <div>
        <div className="w-5/6 border-2 ">
            <button onClick={sendMessage}>
                test echo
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