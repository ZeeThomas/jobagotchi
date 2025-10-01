import "../../styles/signUpForm.css"
import React, {useState} from 'react';
import {doCreateUserWithEmailAnPassword } from "../../firebase/auth";
import {useAuth} from "../../contexts/authContext/index"
import {Navigate, Link, useNavigate} from 'react-router-dom'

export const SignUpForm = () =>
{
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [isRegistering, setIsRegistering] = useState(false)
    const {userLoggedIn} = useAuth() || false
    const onSubmit = async (e) => 
    {
        e.preventDefault()
        if(!isRegistering)
        {
            setIsRegistering(true)
            await doCreateUserWithEmailAnPassword(email, password)
        }
    }

    return(
        <div class="signUpForm">
            {console.log("is user logged in?: ", userLoggedIn)}
            {userLoggedIn && (<Navigate to={'/home'} replace={true} />)}
            <div class="text-section">
                <h1>Welcome Back</h1>
                <p>Job Hunting Made Adorable</p>
            </div>
            
            <form>
                {/*<div class="name-section">
                    <label id="name-label" for="fname" value={(e) => {setEmail(e.target.value)}>Name</label>
                    <input type="text" id="name" name="fname" />
                    </div> */
                }
                <div class="email-section">
                    <label id="email-label" for="email" >Email</label>
                    <input type="text" id="email" name="email" onChange={(e) => {setEmail(e.target.value)}}/>
                </div>
                <div class="password-section">
                    <label id="password-label"for="password">Password:</label>
                    <input type="password" id="password" name="email" onChange={(e) => {setPassword(e.target.value)}} />
                </div>
                <div class="button-section">
                    <button>Sign Up</button>
                </div>
                
            </form>
            
        </div>
    );
}