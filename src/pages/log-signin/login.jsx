import "../../styles/login.css"
import {LogoImage} from "./logoImage"
import {LoginForm} from "./loginForm"

export const Login = () =>
{
    
        return(
            <div className="container">
                <LogoImage />
                <LoginForm />
            </div>
        );
}