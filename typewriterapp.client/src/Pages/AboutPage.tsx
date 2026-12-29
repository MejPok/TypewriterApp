import githubLogo from "../images/github.png";

function AboutPage(){
    return (
        <div className="m-auto w-4/6 text-center">
            <h2>
                This page was made by lukasprogram for tenth week of hackclubs Terra project. (and eleventh)
            </h2>
            <a href="https://github.com/MejPok" target="_blank" rel="noopener noreferrer"
                className="w-15 m-auto"
                >
                    <img src={githubLogo} alt="GitHub"  className="inline-block w-15 mt-8
                    hover:scale-110"/>
            </a>
        </div>
    )
}
export default AboutPage;