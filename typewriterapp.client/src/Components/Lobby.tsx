import type { Player } from "../Types";

function Lobby(prop: LobbyProps) {
    return <div>
        <div className="">

        </div>
        <div className="w-5/6 border-2 text-center m-auto bg-cyan-50">
            <h2>Room Code: <span className="font-bold"> {prop.roomCode} </span></h2>

            <h2 className="text-3xl">Players in room</h2>

            {prop.players.map((player, index) => (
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
                        prop.sendMessage("PlayerReady", {isReady: !prop.ready});
                        prop.setReady(!prop.ready);
                    }}>
                Ready
            </button>

        </div>

    </div>
}
export default Lobby;

type LobbyProps = {
    players: Player[];
    sendMessage: (type: string, data?: any) => void;
    ready: boolean;
    setReady: React.Dispatch<React.SetStateAction<boolean>>;
    roomCode: string;
};