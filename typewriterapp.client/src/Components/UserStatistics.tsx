import { useEffect, useState } from "react";

function UserStatistics(prop: StatProps){
    
    const [stats, setStats] = useState<PlayerStatistics | null>(null);

    useEffect(() => { //only once
        async function fetchMyStats(){
            try{
                const url =
                    window.location.hostname === "localhost"
                        ? "https://localhost:7009"
                        : "https://lukastypewriter.runasp.net";

                const response = await fetch(`${url}/api/account/stats`, { 
                    credentials: "include"
                });

                if(response.ok){
                    const data = await response.json();
                    console.log(data);
                    setStats(data);
                }

            } catch (stupidErrors){
                console.log("cant fetch stats");
            }
        }

        if (prop.loggedInUser) {
            fetchMyStats();
        }
    }, [prop.loggedInUser]); //starts again only if it changed
    return(
        <div className="bg-amber-50 w-5/6 h-2/5 m-auto border-2 p-5">
            {prop.loggedInUser ? 
            <div>
                {stats && (
                    <>
                    <h1 className="font-bold text-center text-3xl">Your stats</h1>
                    <div className="grid grid-cols-2 grid-rows-3 text-center">
                        <h2>Games won:</h2> <h2>{stats.gamesWon}</h2>
                        <h2>Games player:</h2> <h2>{stats.gamesPlayed}</h2>
                        <h2>Words typed:</h2> <h2>{stats.wordsTyped}</h2>

                    </div>
                    </>
                )}
            
            
            </div> 
            : <h1 className="text-center font-bold p-10 border-2"> Log in for account statistics</h1>}
        </div>
    )
}
interface StatProps{
    loggedInUser: string | null;
}

interface PlayerStatistics {
    gamesWon: number;
    gamesPlayed: number;
    wordsTyped: number;
}
export default UserStatistics;