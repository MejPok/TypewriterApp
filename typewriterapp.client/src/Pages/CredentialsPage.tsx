import { useState } from "react";
import { Button } from "../Components/Button";
import UserStatistics from "../Components/UserStatistics";

interface CredentialsProps{
    setLoggedInUser: (index: string) => void;
    loggedInUser: string | null;
}

function CredentialsPage(prop: CredentialsProps){
    const [signIndex, setSignIndex] = useState<number>(0);
    const [username, setUsername] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [error, setError] = useState<string>("");

    const logOut = async () => {
        const url =
            window.location.hostname === "localhost"
                ? "https://localhost:7009"
                : "https://lukastypewriter.runasp.net";

        const check = await fetch(`${url}/api/account/me`, { //checks if iam even logged in
            credentials: "include"
        });

        console.log("Authentication before logout:", check.status);

        const response = await fetch(
            `${url}/api/account/logout`,
            {
                method: "POST",
                credentials: "include",
            }
        );

        if (response.ok) {
            console.log("Logged out");
            prop.setLoggedInUser("");
        } else {
            console.log("Cant log out");
        }
    }

    const logIn = async () => {
        const url =
            window.location.hostname === "localhost"
                ? "https://localhost:7009"
                : "https://lukastypewriter.runasp.net";

        const response = await fetch(
            `${url}/api/account/login`,
            {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: username,
                    password: password
                })

            }
        );

        if (response.ok) {
            const newresponse = await fetch(`${url}/api/account/me`, {
                credentials: "include"
            });

            const user = await newresponse.json();
            prop.setLoggedInUser(user.username);
            setError("Success");
            setSignIndex(0);
            console.log(user);
        } else {
            setError(await response.text());
            console.log("Login failed.");
        }

    }

    const signIn = async () => {
        const url =
            window.location.hostname === "localhost"
                ? "https://localhost:7009"
                : "https://lukastypewriter.runasp.net";

        const response = await fetch(
            `${url}/api/account/register`,
            {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: username,
                    password: password,
                    email: email
                })

            }
        );

        if (response.ok) {
            console.log("Success registering, please sign in");

            setError("Success");
        } else {
            const data = await response.json();
            
            const errors = data.map((error: { code: string; description: string }) => error.description);
            console.log(errors);
            setError(errors[0]);
            console.log("Registering failed.");
        }
    }

    return(
        <div className="w-4/6 m-auto">
            <UserStatistics loggedInUser={prop.loggedInUser}/>

            {signIndex == 0 ? 
            <div>
            {prop.loggedInUser ? <h2> Logged in as {prop.loggedInUser}</h2> : <></>}

            <div className="flex justify-between">
                <Button content="Log in" onClicked={() => {setSignIndex(1)}}/>
                    <h1>
                        OR
                    </h1>
                <Button content="Sign up" onClicked={() => {setSignIndex(2)}}/>

            </div>
            {prop.loggedInUser ?  
                <div>
                    <div className="w-4/6 border-t-2 m-auto mt-3"></div>
                    <Button content="Log out" onClicked={logOut}/>
                </div>
            : <></>}

            </div>

            : <></>}

            {signIndex == 1 ?  //log in
            <div className="text-center content-center w-4/6 m-auto
            bg-cyan-50 border-2 p-4">

                <h1 className="text-5xl mb-10">Log in</h1>
                <div className="grid grid-cols-2 grid-rows-2 gap-2">
                    <label>
                        Username:
                    </label>
                    <input 
                        className="w-5/6 border-2
                        border-cyan-700 bg-white text-center
                        mb-4 block m-auto"
                        placeholder="Username"
                        onChange={(e) => {setUsername(e.target.value)}}
                    />
                    <label>
                        Password:   
                    </label>
                    <input 
                        className="w-5/6 border-2
                        border-cyan-700 bg-white text-center
                        mb-4 block m-auto"
                        placeholder="Password"
                        type="password"
                        onChange={(e) => {setPassword(e.target.value)}}
                    />
                </div>

                <Button content="Log in" onClicked={() => {logIn()}}/>
                <h2 className="text-red-400">{error}</h2>

                {prop.loggedInUser ? <h2> Logged in as {prop.loggedInUser}</h2> : <></>}

                <h2></h2>

            </div> 
            : <></>}

            {signIndex == 2 ?  //sign in
            <div className="text-center content-center w-4/6 m-auto
            bg-cyan-50 border-2 p-4">

                <h1 className="text-5xl mb-10">Sign up</h1>
                <div className="grid grid-cols-2 grid-rows-3 gap-2">
                    <label>
                        Username:
                    </label>
                    <input 
                        className="w-5/6 border-2
                        border-cyan-700 bg-white text-center
                        mb-4 block m-auto"
                        placeholder="Username"
                        onChange={(e) => {setUsername(e.target.value)}}
                    />
                    <label>
                        Email:
                    </label>
                    <input 
                        className="w-5/6 border-2
                        border-cyan-700 bg-white text-center
                        mb-4 block m-auto"
                        placeholder="Email"
                        onChange={(e) => {setEmail(e.target.value)}}
                    />
                    <label>
                        Password:   
                    </label>
                    <input 
                        className="w-5/6 border-2
                        border-cyan-700 bg-white text-center
                        mb-4 block m-auto"
                        placeholder="Password"
                        type="password"
                        onChange={(e) => {setPassword(e.target.value)}}
                    />
                </div>

                <Button content="Sign up" onClicked={() => {signIn()}}/>
                <h2 className="text-red-400">{error}</h2>

            </div> 
            : <></>}


        </div>
        
    )
}

export default CredentialsPage;