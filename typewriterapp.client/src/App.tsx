import { useState } from 'react';
import './App.css';
import { MainPage } from './Pages';
import Navbar from './Components/Navbar';
import JoinPage from './Pages/JoinPage';
import PlayPage from './Pages/PlayPage.tsx';


function App() {
    const [pageIndex, setPageIndex] = useState<number>(0);
    const [roomCode, setRoomCode] = useState<string>("");
    return <>
        <Navbar 
            pageIndex={pageIndex}
            setPageIndex={setPageIndex} />
        {pageIndex === 0 ? <MainPage setPageIndex={setPageIndex} /> : <></> }
        {pageIndex === 1 ? <JoinPage setPageIndex={setPageIndex} setRoomCode={setRoomCode} roomCode={roomCode}/> : <></> }
        {pageIndex === 2 ? <PlayPage /> : <></> }


    
    </>
    
}

export default App;