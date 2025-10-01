import logo from "../../assets/egg.jpeg"
import "../../styles/logoImage.css"
export const LogoImage = () =>
{
    return (
            <div class="logoImage">
                <img src={logo}></img>
            </div>
           
        )
}