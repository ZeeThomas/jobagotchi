import "../../styles/login.css"
import {LogoImage} from "./logoImage"
import {SignUpForm} from "./signUpForm"
export const SignUp = () =>
{
    return (
        <div className="container">
            <LogoImage />
            <SignUpForm />
        </div>
    );
}