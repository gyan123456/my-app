import React from 'react'
import { useState } from 'react'


export default function TextForm(props){
    const handleClick = () => {
        let newText=text.toUpperCase();
        setText(newText);
    }
    const handleOnChange = (event)=>{
        setText(event.target.value);
    }
    const handleLowClick=()=>{
        let newText=text.toLowerCase();
        setText(newText);
    }



    const [text ,setText]=useState("Enter Text here")


    return(
        <>
        <div className='container'>
        <div>
            <div className='mb-3'>
                <label for="myBox" className='form-label'>{props.heading}</label>
                <textarea className='form-control' id="myBox" rows="3" onChange={handleOnChange} value={text}></textarea>

            </div>
            <button className='btn tbn-primary' onClick={handleClick}>Conveted UpperCase</button>
             <button className='btn tbn-primary' onClick={handleLowClick}>Conveted UpperCase</button>
        </div>
        </div>
        <div className='container'>
            <h3>Total words is {text.split(" ").length} and total character is : {text.length}</h3>
            <h2>Preview</h2>
            <p>{text}</p>
        </div>
        </>
    )
}