import {PetState} from "./types";
export interface LevelRule
{
    level: string;
    condition: (pet: PetState) => boolean;
}

export const LEVEL_RULES: LevelRule[] = [
    {level: "Egg", condition: (pet: PetState) => true},
    {level: "Baby", condition: (pet: PetState) => pet.hunger > 0},
    {level: "Child", condition: (pet: PetState) => (pet.skill >0||pet.social >0) && pet.hunger >50},
    {level: "Teen", condition: (pet: PetState) => pet.hunger === 100 && pet.skill >= 5 && pet.social >= 3}
]