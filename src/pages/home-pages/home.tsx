import "../../styles/home.css"
import {PetContext} from "../../states/petContext"
import { PET_IMAGES } from "../../states/petImages";
import {useContext, useState, useEffect} from "react";
import {ActionBar} from "./actionBar"
import {HomeHeader} from "./homeHeader"
export const Home = () => 
{
    const context = useContext(PetContext)
    
   
    if (!context) return <div>loading...</div>
    const {state} = context;
    const toma = PET_IMAGES[state.level]

    return ( 
        <div id="home-page">
            <HomeHeader />
            <img id="toma" src={toma}/>
            <ActionBar/>
        </div>
    
   
    );
   
}