import { PetState, PetAction} from "./types";
import { LEVEL_RULES } from "./levelRules";
export const initialPetState: PetState = {
    hunger: 0, 
    social: 0,
    skill: 0,
    confidence: 0,
    level: "Egg",
};
function getCurrentLevel(pet: PetState): string
{
    for(let i=LEVEL_RULES.length -1; i>=0; i--)
    {
        if(LEVEL_RULES[i].condition(pet))
        {
            return LEVEL_RULES[i].level;
        }
    }
    return "Egg"
}
export const petReducer = (state: PetState, action: PetAction): PetState =>
{
    switch(action.type)
    {
        
        case "FEED":
        {
            let feedAmount = 0;
            if(action.size == "small")
            {
                //tailor your resume 
                feedAmount = 10;
            }
            else if (action.size == "medium")
            {
                feedAmount = 15;
            }
            else if(action.size == "large")
            {
                feedAmount = 20;
                console.log("fed 20pts for large")
            }
            const updatedPet = {...state, hunger: state.hunger + feedAmount}
            updatedPet.level = getCurrentLevel(updatedPet);
            return updatedPet;
        }
        case "SKILL":
        {
            console.log("Increase Skill level by ", action.amount, "pts")
            const updatedPet = {...state, skill: state.skill + action.amount}
            updatedPet.level = getCurrentLevel(updatedPet);
            return updatedPet;
        }
          
        case "SOCIAL":
        {
            console.log("Increase Social level by ", action.amount, "pts")
            const updatedPet = {...state, social: state.social + action.amount}
            updatedPet.level = getCurrentLevel(updatedPet);
            return updatedPet;
        }
           
        case "CONFIDENCE":
        {
            console.log("Increase confidence level by ", action.amount, "pts")
            return {...state, confidence: state.confidence + action.amount}
        }
              
        default: 
            return state;
        
    }
}