import "../../styles/loginForm.css"
import React, {useState} from 'react'
import { Navigate, Link } from 'react-router-dom'
import { doSignInWithEmailAndPassword } from "../../firebase/auth"
import {useAuth} from "../../contexts/authContext/index"
export const LoginForm = () =>
{
    const {userLoggedIn} = useAuth()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [isSignedIn, setIsSignedIn] = useState(false)
    const [errorMessage, setErrorMessage] = useState('')
    const onSubmit = async (e) => 
    {
        e.preventDefault()
        if(!isSignedIn)
        {
            setIsSignedIn(true);
            await doSignInWithEmailAndPassword(email, password)
        }
    }
    return(
        <div class="loginForm">
            {console.log("user is logged in?: ",userLoggedIn)}
            {userLoggedIn && (<Navigate to={'/home'} replace={true} />)}
            <div class="text-section">
                <h1>Welcome Back</h1>
                <p>Job Hunting Made Adorable</p>
            </div>
            
            <form onSubmit={onSubmit}>
                <div class="email-section">
                    <label id="email-label" for="email">Email</label>
                    <input type="text" id="email" name="email" onChange={(e) => {setEmail(e.target.value)}}/>
                </div>
                <div class="password-section">
                    <label id="password-label"for="password">Password:</label>
                    <input type="password" id="password" name="email"onChange={(e) => {setPassword(e.target.value)}} />
                </div>
                <div class="button-section">
                    <button>Log in</button>
                </div>
                
            </form>
            <div class="signup-section">
                <p>Don't have an account?<Link to="/Signup">Sign Up</Link></p>
            </div>
        </div>
    );
    
}