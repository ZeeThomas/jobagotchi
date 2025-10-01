import {createContext, useReducer, ReactNode, useContext} from "react";
import {petReducer, initialPetState} from "./petReducer";
import {PetState, PetAction} from "./types";

//defining context type
type PetContextType = 
{
    state: PetState;
    dispatch: React.Dispatch<PetAction> //let you send actions to the reducer
};

//creating context
export const PetContext = createContext<PetContextType | undefined>(undefined);
//context provider component
type PetProviderProps = 
{
    children: ReactNode;
};

export const PetProvider = ({children}: PetProviderProps) => 
{
    const [state, dispatch] = useReducer(petReducer, initialPetState);

    return(
        <PetContext.Provider value={{state, dispatch}}>
            {children}
        </PetContext.Provider>
    );
};
export const usePet = (): PetContextType => 
{   
    
    const context = useContext(PetContext);
    if(!context)
    {
        throw new Error("usePet must be within a PetProvider");
    }
    return context
}