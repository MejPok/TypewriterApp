import { useEffect, useRef, useState } from "react";
import type { Player } from "../Types";
import Lobby from "../Components/Lobby";
import  Game from "../Components/Game";
import GameEndPage from "./GameEndPage";

function PlayPage(prop: PlayPageProps){
    const socket = useRef<WebSocket | null>(null);
    const [players, setPlayers] = useState<Player[]>([]);
    const [ready, setReady] = useState<boolean>(false);
    const [gameStarted, setGameStarted] = useState<boolean>(false);
    const [startTime, setStartTime] = useState<number | null>(null);
    const [countdown, setCountdown] = useState<number | null>(null);
    const [typeText, setTypeText] = useState<string>("");
    const [gameFinished, setGameFinished] = useState<boolean>(false);


    useEffect(() => {
        const url =
            window.location.hostname === "localhost"
                ? "wss://localhost:7009/ws"
                : "wss://lukastypewriter.runasp.net/ws";

        const ws = new WebSocket(
            `${url}?playerToken=${prop.playerToken}`
        );

        socket.current = ws;

        ws.onopen = () => {
            console.log("Connected to server!");
        };

        ws.onmessage = (event) => {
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
                    case "GameStarting":
                        const startTime = message.data.startTime;
                        const typeText = message.data.typeText;
                        setTypeText(typeText);
                        setStartTime(startTime);
                        break;
                    case "PlayerProgressChanged":
                        console.log("Received progress:", message);
                        setPlayers(prev =>
                            prev.map(p =>
                                p. name === message.data.playerName
                                    ? { ...p, progress: message.data.progress }
                                    : p
                            )
                        );

                        break;
                    case "PlayerFinished":
                        console.log("Player finished:", message);

                        setPlayers(prev =>
                            prev.map(p =>
                                p. name === message.data.playerName
                                    ? { ...p, completed: true, finishedOrder: message.data.order }
                                    : p
                            )
                        );
                        break;
                    case "GameOver":
                        setGameFinished(true);
                        break;
                }
        };

        ws.onclose = (event) => {
            console.log("Disconnected:", event.code, event.reason);

            if (socket.current === ws) {
                socket.current = null;
            }
        };

        ws.onerror = (error) => {
            console.log("WebSocket error:", error);
        };

        return () => {
            console.log("Cleaning up WebSocket");

            ws.close();

            if (socket.current === ws) {
                socket.current = null;
            }
        };
    }, [prop.playerToken]);

    useEffect(() => {
        if (!startTime) return;

        const interval = setInterval(() => {
            const remaining = startTime - Date.now();

            if (remaining <= 0) {
                setGameStarted(true);
                setCountdown(0);
                clearInterval(interval);
            } else {
                setCountdown(Math.ceil(remaining / 1000));
            }

        }, 50);

        return () => clearInterval(interval);
    }, [startTime]);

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
    

    return (
        <div>
            {gameStarted ? (
                gameFinished ? (
                    <>
                    <GameEndPage players={players}/>
                    </>
                ) : (
                    <Game players={players} sendMessage={sendMessage} typeText={typeText} />
                )
            ) : countdown !== null ? (
                <div className="text-6xl font-bold text-center">
                    {countdown === 0 ? "GO!" : countdown}
                </div>
            ) : (
                <Lobby
                    roomCode={prop.roomCode}
                    players={players}
                    sendMessage={sendMessage}
                    ready={ready}
                    setReady={setReady}
                />
            )}
        </div>
    );
}

interface PlayPageProps{
    roomCode: string;
    playerName: string;
    playerToken: string;
}

export default PlayPage;