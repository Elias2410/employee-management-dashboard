import { useState } from "react";

function Counter() {

    let [count, setCount] = useState(0)

    let incrementByThree = ()=> {
        setCount((prev)=> prev + 3)
    }

    return(
        <>
            <h1>{count}</h1>
            <button onClick={()=> setCount(count + 1)}>increase</button>
            <button onClick={()=> setCount(count - 1)}>decrease</button>
            <button onClick={()=> setCount(0)}>reset</button>
            <button onClick={()=> incrementByThree()}>increase by 3</button>
        </>
        
    )

}

export default Counter