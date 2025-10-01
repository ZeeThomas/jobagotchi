import "../../styles/actionBar.css"
import dessertIcon from "../../assets/dessert.png"
import hamburgerIcon from "../../assets/hamburger.png"
import snackIcon from "../../assets/snack.png"
import {toast} from "react-hot-toast"
import {PetContext} from "../../states/petContext";
import {useState, useContext} from "react";
/*
<a href="https://www.flaticon.com/free-icons/dessert" title="dessert icons">Dessert icons created by Freepik - Flaticon</a>

*/
export const ActionBar = () =>
{
    const [activeDropDown, setActiveDropdown] = useState<string |null>(null);
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [link, setLink] = useState("")
    const toggleDropdown = (button: string) =>
    {
        if(button == "Feed")
        {
            setActiveDropdown("Feed");
        }
        else if (button == "Skill")
        {
            setActiveDropdown("Skill")
        }
        else if (button == "Social")
        {
            setActiveDropdown("Social")
        }
        else if(button == "Confidence")
        {
            setActiveDropdown("Confidence");
        }
        
    }

    const handleFeed = (amount: string, link: string) =>
    {
        if(link.trim() === "")
            return; //"empty string"
        if(amount == "Large")
        {
            dispatch({type: "FEED", size: "large"})
            toast.success("You fed your joba's a large meal!", {className: "successful-toast", duration: 10000});
        }
        else if(amount == "Medium")
        {
            dispatch({type: "FEED", size: "medium"})
            toast.success("You fed your joba's a medium meal!", {className: "successful-toast", duration: 10000});
        }
        else if (amount === "Small")
        {
            dispatch({type: "FEED", size: "small"})
            toast.success("You fed your joba's a small meal!", {className: "successful-toast", duration: 10000});
        }
        setLink(""); //reset link
        
    }
    const refineSkill = (amount: number, link:string) =>
    {
        if(link.trim() === "")
            return; //"empty string"
        dispatch({type: "SKILL", amount: amount})
        let message = "You increase your joba's skill by "+amount+"pts"
        toast.success(message, {className: "successful-toast", duration: 10000});
        setLink("");
    }
    const handleSocial = (amount: number) => 
    {
        dispatch({type: "SOCIAL", amount: amount})
        let message = "You increase your joba's social bar by "+amount+"pts"
        toast.success(message, {className: "successful-toast", duration: 10000});
    }
    const context = useContext(PetContext);
    if(!context) throw new Error("PetContext not found");
    const {dispatch} = context;

    return(
        <div id="bar">
            <div className="container">
                <button className="main-button" onClick={()=>toggleDropdown("Feed")}>Feed</button>
                {activeDropDown == "Feed" && (
                    <div className="dropdown">
                    <a onClick={()=>setSelectedOption("Large")}><img src={dessertIcon}></img>Apply for a job(20pts)</a>
                    {selectedOption == "Large" && (
                        <div className="input-container">
                            <input type="text" placeholder="Paste Job Link Here" value={link} onChange={(e)=>setLink(e.target.value)}></input>
                            <button onClick={()=>handleFeed("Large", link)}>Submit</button>
                        </div>
                    )}
                    <a onClick={()=>setSelectedOption("Medium")}><img src={hamburgerIcon}></img>Write a cover Letter (15pts)</a>
                    {selectedOption == "Medium" && (
                        <div className="input-container">
                            <input type="text" placeholder="Paste Doc Link Here" value={link} onChange={(e)=>setLink(e.target.value)}></input>
                            <button onClick={()=>handleFeed("Medium",link)}>Submit</button>
                        </div>
                    )}
                    <a onClick={()=>setSelectedOption("Small")}><img src={snackIcon}></img>Tailor your resume(10pts)</a>
                    {selectedOption == "Small" && (
                        <div className="input-container">
                            <input type="text" placeholder="Paste Doc Link Here" value={link} onChange={(e)=>setLink(e.target.value)}></input>
                            <button onClick={()=>handleFeed("Small", link)}>Submit</button>
                        </div>
                    )}
                    </div>
                )}
            </div>
            <div className="container">
                <button className="main-button" onClick={()=>toggleDropdown("Skill")}>Skill</button>
                {activeDropDown == "Skill" && (
                    <div className="dropdown">
                    <a onClick={()=>setSelectedOption("Project")}><img src={dessertIcon}></img>Work On Project(5pts)</a>
                    {selectedOption == "Project" && (
                        <div className="input-container">
                            <input type="text" placeholder="Paste Github Link Here" value={link} onChange={(e)=>setLink(e.target.value)}></input>
                            <button onClick={()=>refineSkill(5,link)}>Submit</button>
                        </div>
                    )}
                    <a onClick={()=>setSelectedOption("Challenge")}><img src={hamburgerIcon}></img>Practice a coding or design challenge (5pts)</a>
                    {selectedOption == "Challenge" && (
                        <div className="input-container">
                            <input type="text" placeholder="Paste Github Link Here" value={link} onChange={(e)=>setLink(e.target.value)}></input>
                            <button onClick={()=>refineSkill(5,link)}>Submit</button>
                        </div>
                    )}
                    <a onClick={()=>setSelectedOption("Article")}><img src={snackIcon}></img>Read an article about coding(2pts)</a>
                    {selectedOption == "Article" && (
                        <div className="input-container">
                            <input type="text" placeholder="Paste Article Link Here" value={link} onChange={(e)=>setLink(e.target.value)}></input>
                            <button onClick={()=>refineSkill(2,link)}>Submit</button>
                        </div>
                    )}
                    </div>
                )}
            </div>
            <div className="container">
                <button className="main-button" onClick={()=>toggleDropdown("Social")}>Socialize</button>
                {activeDropDown == "Social" && (
                    <div className="dropdown">
                    <a onClick={()=>handleSocial(2)}><img src={dessertIcon}></img>Scroll on Linkedin(2pts)</a>
                    <a onClick={()=>handleSocial(3)}><img src={hamburgerIcon}></img>Interact with a forum(3pts)</a>
                    <a onClick={()=>setSelectedOption("Post")}><img src={snackIcon}></img>Make LinkedIn Post(5pts)</a>
                    {selectedOption == "Post" && (
                        <div className="input-container">
                            <input type="text" placeholder="Paste LinkdIn Post Here" value={link} onChange={(e)=>setLink(e.target.value)}></input>
                            <button onClick={()=>{
                                if(link.trim() === "")
                                    return;
                                handleSocial(5)
                                setLink("")
                            }}>Submit</button>
                        </div>
                    )}
                    </div>
                )}        
            </div>
            <div className="container">
                <button className="main-button" onClick={()=>toggleDropdown("Confidence")}>Confidence</button>
            </div>
           
        </div>
       
    );
}