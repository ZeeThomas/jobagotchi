import "../../styles/homeHeader.css"
import menuIcon from "../../assets/menu_icon.png"
import mailIcon from "../../assets/inbox_icon.png"
import {usePet} from "../../states/petContext"
import {ProgressBar} from "./progressBar"

export const HomeHeader:React.FC = () =>
{
    const {state, dispatch} =usePet();
    let hunger = state.hunger;
    let skill = state.skill;
    let social = state.social;
    let level = state.level;
    return(
        <div id="container">
            <div id="header">
                <button><img id="menuIcon" src={menuIcon} /></button>
                <h3 id="toma-name">Name of Toma</h3>
                <button><img id="mailIcon" src={mailIcon} /></button>
            </div>
            <div id="progressBar-hunger">
                <ProgressBar type={"Hunger"} amount={hunger} max={100}/> 
            </div>
            <div id="progressBar-skill">
                <ProgressBar type={"Skill"} amount={skill} max={5}/> 
            </div>
            <div id="progressBar-social">
                <ProgressBar type={"Social"} amount={social} max={3}/> 
            </div>
            <div id="level-text-container">
                <p id="level">{level}</p>
            </div>
            
        </div>
    );
}