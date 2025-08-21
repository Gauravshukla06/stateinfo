import{useState} from "react"

function Car(){
    const[name1,setName1]=useState("TOYOTA");
    const[speed,setSpeed]=useState(120);
    const[color,setColor]=useState("BLUE")

    const changeNameFunc=()=>{
        setName1("BMW")
    }

     const changeSpeedFunc=()=>{
        setSpeed(400)
    }

     const changeColorFunc=()=>{
        setColor("Black")
    }


    return(
        <div>
        <h1>name is{name1}</h1>
         <h1>speed is{speed}</h1>
         <h1>Color is{color}</h1>
        <button style={{marginRight: "10px"}} onClick={changeNameFunc}>changeName</button>
        <button style={{marginRight: "10px"}} onClick={changeSpeedFunc}>changeSpeed</button>
        <button style={{marginRight: "10px"}} onClick={changeColorFunc}>changeColor</button>
            </div>
    )
}
export default Car;