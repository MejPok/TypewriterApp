import type { Player } from "../Types";

function GameEndPage(prop: GameEndProps){
     return (
        <div>
            <h1 className="text-center text-4xl mb-8">
                Game Over
            </h1>

            <div className="w-4/6 m-auto border-2 rounded-2xl">
            
                {prop.players
                    .sort((a, b) => a.finishedOrder - b.finishedOrder)
                    .map((player, index) => (
                        <div key={index}>
                            <div className={`flex justify-between p-5 ${
                                player.finishedOrder === 1
                                    ? "bg-yellow-400 text-black rounded-2xl"
                                    : ""
                            }`}>
                                <h2 className="text-3xl">
                                    {player.finishedOrder}.
                                </h2>
                                <h2 className="text-2xl">
                                    {player.name}
                                </h2>
                            </div>

                            {index !== prop.players.length - 1 && (
                                <div className="border-t-2 w-4/6 m-auto" />
                            )}
                        </div>
                    ))}
            </div>
        </div>
    );
}
interface GameEndProps{
    players: Player[];
}
export default GameEndPage;