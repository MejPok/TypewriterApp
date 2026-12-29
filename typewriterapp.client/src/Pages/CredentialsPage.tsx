import { useState } from "react";
import { Button } from "../Components/Button";

function CredentialsPage(){
    const [signIndex, setSignIndex] = useState<number>(0);
    const [username, setUsername] = useState<string>("");
    const [password, setPassword] = useState<string>("");


    return(
        <div className="w-4/6 m-auto">
        {signIndex == 0 ? 

        <div className="flex justify-between">
            <Button content="Log in" onClicked={() => {setSignIndex(1)}}/>
            <Button content="Sign up" onClicked={() => {setSignIndex(2)}}/>
        </div>

        : <></>}

        {signIndex == 1 ?  //log in
        <div>
            <input 
                className="w-1/2 h-1/6 border-2
                 border-cyan-700 bg-white text-center
                 mb-4 block m-auto"
                 placeholder="Username"
                onChange={(e) => {setUsername(e.target.value)}}
            />

            <input 
                className="w-1/2 h-1/6 border-2
                 border-cyan-700 bg-white text-center
                 mb-4 block m-auto"
                 placeholder="Password"
                 type="password"
                onChange={(e) => {setPassword(e.target.value)}}
            />


        </div> 
        : <></>}


        </div>
        
    )
}
export default CredentialsPage;