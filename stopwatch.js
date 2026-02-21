import React,{useState,useRef} from "react";
import ReactDom from "react-dom/client"

function Stopwatch(){

     const [time,settime]=useState(0);
     const [running,setrunning]=useState(false)
     const intervalref=useRef(null)
    
     function start(){

        if(!running){

       intervalref.current= setInterval(() => {
            settime((prevTime)=>prevTime+1);
        }, 1000);
    setrunning(true) }}


     function stop(){

        if(running){
         clearInterval(intervalref.current)
         intervalref.current=null;
         setrunning(false);
        }
     }
     function reset(){
         clearInterval(intervalref.current)
         intervalref.current=null;

        settime(0);
     }
    return(
        <>
        <h1>Stopwatch is:{time}</h1>
        <button onClick={start}>start</button>
        <button onClick={stop}>stop</button>
        <button onClick={reset}>reset</button>

        </>
    )
}


ReactDom.createRoot(document.getElementById("root")).render(<Stopwatch></Stopwatch>)

