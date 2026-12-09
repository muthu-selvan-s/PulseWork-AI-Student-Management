import { useEffect, useState } from "react";
import { Button } from "./ui/button";

function Counter(){
    const[count,setcount]=useState(0);
    function increase(){
        setcount(count+1);
    }
    function decrease(){
        setcount(count-1);
    }
    useEffect(()=>{
        console.log("count updated");
    },[count]);
    return(
        <>
        <h3 className="text-lg font-bold shadow p-4 bg-red-100 rounded-lg mt-2 mb-2 mx-2 my-2">Counter app</h3>
        <p className="shadow p-4 bg-red-100 rounded-lg mt-2 mb-2 mx-2 my-2">{count}</p>
        <Button className="shadow p-4 bg-blue-500 rounded-lg mt-2 mb-2 mx-2 my-2" onClick={increase}>
            Increase
        </Button>
        <Button className="shadow p-4 bg-blue-500 rounded-lg mt-2 mb-2 mx-2 my-2" onClick={decrease}>
            Decrease
        </Button>
        </>

    )
}
export default Counter