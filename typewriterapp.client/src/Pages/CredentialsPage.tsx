import { useState } from "react";
import { Button } from "../Components/Button";

interface CredentialsProps{
    setLoggedInUser: (index: string) => void;
}

function CredentialsPage(prop: CredentialsProps){
    const [signIndex, setSignIndex] = useState<number>(0);
    const [username, setUsername] = useState<string>("");
    const [password, setPassword] = useState<string>("");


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
            console.log(user);
        } else {
            console.log("Login failed.");
        }

    }


    return(
        <div className="w-4/6 m-auto">
        {signIndex == 0 ? 

        <div className="flex justify-between">
            <Button content="Log in" onClicked={() => {setSignIndex(1)}}/>
            <Button content="Sign up" onClicked={() => {setSignIndex(2)}}/>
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
            
            


        </div> 
        : <></>}




        </div>
        
    )
}

export default CredentialsPage;