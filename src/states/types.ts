export type PetState = 
{
    hunger: number;
    skill: number;
    social: number;
    confidence: number;
    level: string;
}

export type PetAction = 
    |{type: "FEED"; size: "small" | "medium" | "large"} //goes with hunger
    |{type: "SKILL"; amount: number}//goes with skill
    |{type: "SOCIAL"; amount: number}
    |{type: "CONFIDENCE"; amount: number};
