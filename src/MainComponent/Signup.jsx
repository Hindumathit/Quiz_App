import { useState } from "react"
import "./Signup.css"
export default function Signup(){
    let [signupstate,setsignup]=useState({name:"",email:"",password:"",quiz:null})
    function handleInput(eve){
        setsignup({...signupstate,[eve.target.name]:eve.target.value})

    }
    async function handleSubmit(eve){
        eve.preventDefault()
        let res=await fetch("https://690ecf63bd0fefc30a057a1f.mockapi.io/api/users",{
            method:"post",
            headers:{
                "content-type":"application/json"
            },
            body:JSON.stringify(signupstate),
        })
        let result=await res.json();
        setsignup({
            name:"",
            email:"",
            password:"",
            quiz:null,
        })
    }
    return(
        <div className="signup">
            <form action="" onSubmit={handleSubmit}>
                <h1>Signup</h1>
                <input type="text" placeholder="Enter name" name="name" onInput={handleInput} />
                <input type="email" placeholder="Enter emailid" name="email" onInput={handleInput} />
                <input type="password" placeholder="Enter password" name="password" onInput={handleInput}/>
                <input type="submit" disabled={signupstate.name && signupstate.email && signupstate.password ? false:true}/>
            </form>
        </div>
    )
}