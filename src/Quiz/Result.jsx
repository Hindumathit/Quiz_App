import { useContext } from "react";
import { MyContext } from "../Context";
export default function Result(){

    let [data]=useContext(MyContext)
    console.log(data)
    return(
        <div>
            {data.map((ele,i)=>{
                return(
                    <div key={i}>
                        <p>Question:{ele.question}</p>
                        <h5>Correct answer :{ele.correctanswer}</h5>
                        <h4>Youranswer: {ele.youranswer}</h4>
                    </div>
                )
            })}
        </div>
    )
}