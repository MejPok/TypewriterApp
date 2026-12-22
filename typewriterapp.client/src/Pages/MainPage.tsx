function MainPage(prop: MainPageProps) {
    return <div className="text-center">
        <h1 className="text-5xl"> Welcome to lukasprograms typewriter!</h1>
        <div 
            className="mt-10 m-auto  bg-cyan-100 w-3xl h-14 border-2 
            rounded-2xl text-center content-center text-3xl font-bold"
            onClick={() => {prop.setPageIndex(1)}} >
            Play
        </div>
    </div>
}

interface MainPageProps {
    setPageIndex: (index: number) => void;
}
export default MainPage;