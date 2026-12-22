import { useState } from 'react';
import './App.css';
import { MainPage } from './Pages';
import Navbar from './Components/Navbar';

function App() {
    const [pageIndex, setPageIndex] = useState<number>(0);

    return <>
        <Navbar 
            pageIndex={pageIndex}
            setPageIndex={setPageIndex} />
        {pageIndex === 0 ? <MainPage setPageIndex={setPageIndex} /> : <></> }
    
    </>
    
}

export default App;