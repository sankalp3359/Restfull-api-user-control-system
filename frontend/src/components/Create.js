import React, { useState } from 'react'
import './Create.css';

const Create = () => {

    const[name,setUserName] = useState("")
    const[email,setUserEmail] = useState("")
    const[age,setUserAge] = useState("0")

    

    const EmailChangeHandler=(event) =>{
         setUserEmail(event.target.value)
    }

    const AgeChangeHandler=(event) =>{
         setUserAge(event.target.value)
    }

    const submitHandler=async(event) =>{
        event.preventDefault()

        const addUser ={name,email,age}
          

        const response = await fetch("http://localhost:4000/send",{
          method:"POST",
          body: JSON.stringify(addUser),
          headers:{
            "Content-Type" : "application/json"
          }
        })
    

        const result = await response.json()
  
        if(!response.ok){
          console.log(result.error)
        }
        if(response.ok){
          console.log(result)
        }
      }
  return (
    <form className="Create-form" onSubmit={submitHandler}>
      <div className="Create-form__controls">
      <h5 className="Form-title fw-bold mb-3 text-center ">Enter Information</h5>
        <div className="Create-form__control">
          <label>Name</label>
          <input type="text" value={name} onChange={(event) =>
        setUserName(event.target.value)}/>
        </div>
        <div className="Create-form__control">
          <label>Email</label>
          <input type="email" value={email} onChange={EmailChangeHandler}/>
        </div>
        <div className="Create-form__control">                                                                                   
          <label>Age</label>
          <input type="number" value={age} onChange={AgeChangeHandler} />
        </div>
        <div className="Create-form__actions">
          <button type="submit">Submit</button>
        </div>
      </div>
    </form>
  )
}

export default Create
