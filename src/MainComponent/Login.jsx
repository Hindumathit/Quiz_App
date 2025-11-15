import "./Login.css"

export default function Login(){
    return(
        <div className="login">
            <form action="">
                <h1>Login</h1>
                <input type="email" placeholder="Enter email id" />
                <input type="password" placeholder="Enter password" />
                <input type="submit" />
            </form>
        </div>
    )
}