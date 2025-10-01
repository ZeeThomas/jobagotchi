import "../../styles/progressBar.css"

type ProgressBarProps = 
{
    type: string;
    amount: number;
    max: number;
}
export const ProgressBar: React.FC<ProgressBarProps> = ({type, amount, max}) =>
{
    const percent = Math.min(Math.round((amount/max)*100),100);
    return(
        <div id="progress">
            <div className="bar" style={{width: `${percent}%`}}><p id="progress-bar-text">{type}</p></div> 
            <span>{percent}%</span>    
        </div>
    );
}