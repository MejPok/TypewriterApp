import { Button } from "../Components/Button";
import type { Player } from "../Types";

function GameEndPage(prop: GameEndProps){
    console.log("setPageIndex:", prop.setPageIndex);
    console.log("Type:", typeof prop.setPageIndex);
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

            <Button content="Back to menu" onClicked={() => {prop.setPageIndex(1);}}/>
        </div>
    );
}
interface GameEndProps{
    players: Player[];
    setPageIndex: (index: number) => void;
}
export default GameEndPage;