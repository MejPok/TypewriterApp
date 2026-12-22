import { useEffect, useState } from 'react';
import './App.css';
import { MainPage } from './Pages';

function App() {
    const [pageIndex, setPageIndex] = useState<number>();
    setPageIndex(0);

    /*
    useEffect(() => {
        populateWeatherData();
    }, []);
    */

    /*
    async function populateWeatherData() {
        const response = await fetch('weatherforecast');
        if (response.ok) {
            const data = await response.json();
            setForecasts(data);
        }
    } */

    if (pageIndex === 0) {
        return MainPage();
    }
}

export default App;