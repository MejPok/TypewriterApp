import { useState, useEffect} from 'react';
import './App.css';
import { MainPage } from './Pages';
import Navbar from './Components/Navbar';
import JoinPage from './Pages/JoinPage';
import PlayPage from './Pages/PlayPage.tsx';
import AboutPage from './Pages/AboutPage.tsx';
import CreatePracticeRange from './Pages/CreatePracticePage.tsx';
import CredentialsPage from './Pages/CredentialsPage.tsx';


function App() {
    const [pageIndex, setPageIndex] = useState<number>(0);
    const [roomCode, setRoomCode] = useState<string>("");
    const [playerName, setPlayerName] = useState<string>("");
    const [playerToken, setPlayerToken] = useState<string>("");

    const [loggedInUser, setLoggedInUser] = useState<string | null>(null); //logging in
    const [loadingUser, setLoadingUser] = useState(true); //surviving refresh


    useEffect(() => { //tries if user isnt already logged in
    async function checkLogin() {
        try {
            const url =
                window.location.hostname === "localhost"
                    ? "https://localhost:7009"
                    : "https://lukastypewriter.runasp.net";

            const response = await fetch(`${url}/api/account/me`, {
                credentials: "include"
            });

            if (response.ok) {
                const user = await response.json();
                setLoggedInUser(user.username);
            }
        }
        catch (error) {
            console.error(error);
        }
        finally {
            setLoadingUser(false);
        }
    }

    checkLogin();
}, []);


    return <>
        <Navbar 
            loggedInUser={loggedInUser}
            pageIndex={pageIndex}
            setPageIndex={setPageIndex} />
            <div className='h-screen animated-background min-h-screen'>

        {pageIndex === 0 ? <MainPage setPageIndex={setPageIndex} /> : <></> }
        {pageIndex === 1 ? <JoinPage loggedInUser={loggedInUser} setPlayerToken={setPlayerToken} playerName={playerName} setPlayerName={setPlayerName} setPageIndex={setPageIndex} setRoomCode={setRoomCode} roomCode={roomCode}/> : <></> }
        {pageIndex === 2 ? <PlayPage setPageIndex={setPageIndex} playerToken={playerToken} playerName={playerName} roomCode={roomCode} /> : <></> }
        {pageIndex === 10 ? <AboutPage /> : <></>}
        {pageIndex === 11 ? <CreatePracticeRange /> : <></>}
        {pageIndex === 20 ? <CredentialsPage loggedInUser={loggedInUser} setLoggedInUser={setLoggedInUser}/> : <></>}

            </div>

        <div className='bg-stone-200 h-[5vh] border-t-2 text-center items-center'>
            <h2>
                App by lukasprogram, 2026-2027
            </h2>
        </div>

    
    </>
    
}

export default App;