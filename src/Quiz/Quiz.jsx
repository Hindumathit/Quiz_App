import React from "react"
import { useContext } from "react"
import "./Quiz.css"
import {MyContext} from "../Context";
import { Link } from "react-router-dom";
const Quiz=()=>{
    let [data,setData,index,setIndex]=useContext(MyContext);
    console.log(data,index)
    let oneQuest=data[index]
    function handleInput(eve){
        oneQuest.youranswer=eve.target.value;
        setData([...data]);
    }
        return(
        <div className="quiz">
            <header>
                <div>
                    <h5>Username</h5>
                </div>
                <div>
                    <h5>Time</h5>
                </div>
            </header>
            <main>
                <div>{oneQuest.question}</div>
                <div>
                    {
                        oneQuest.option.map((e,i)=>{
                            return <div key={i}>
                            <input type="radio" value={e} name='option' onChange={handleInput} checked={oneQuest.youranswer == e?false:true}/>
                            <label>{e}</label></div>
                        })
                    }
                </div>
                <div>{data.map((e)=>{
                    return <button key={e.id} onClick={()=>{
                        setIndex(i)
                    }}>{e.id}</button>
                })}</div>
            </main>
            <footer>
                <div>
                    <button>Pervious</button>
                    <button>Next</button>
                </div>
                <div>
                    <Link to="/result"><button>submit</button></Link>
                </div>
            </footer>
        </div>
    )
}
export default Quiz