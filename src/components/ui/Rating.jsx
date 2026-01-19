
import { FaStar } from "react-icons/fa"

const Rating= ({rate})=>{

    return(<>
            <div>
            {Array(5).fill(0).map((_,index)=>{
                console.log("index"+index, "rate"+rate ,index < rate)
              
                return <FaStar key={index} color={index < rate ?"#ffc107" : "#ddd" } size={20}/>
            })}
            </div>

    </>)
}

export default Rating