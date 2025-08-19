import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';

const Update = () => {

  const[name,setUserName] = useState("")
  const[email,setUserEmail] = useState("")
  const[age,setUserAge] = useState("0")


  const{id} = useParams()  
  const Navigate =useNavigate()  


  const getSingleUser=async () =>{
      const response = await fetch(`http://localhost:4000/${id}`)

      const result = await response.json()

      if(!response.ok){
          console.log(result.error)
        }
        if(response.ok){
          console.log("update user ",result)

          setUserName(result.name);
          setUserEmail(result.email)
          setUserAge(result.age)
        }
  }  

  const updateHandler=async(e)=>{
      e.preventDefault();

      const updateUser = {name,email,age}

      const response = await fetch(`http://localhost:4000/${id}`,{
        method:"PATCH",
        body: JSON.stringify(updateUser),
          headers:{
            "Content-Type" : "application/json"
          }
       })

      const result = await response.json()
      
      if(!response.ok){
          console.log(result.error)
        }
        if(response.ok){
          alert("Are you sure you want to update user data.....?")
          console.log(result)

          Navigate("/all")
        }
  }

  useEffect(()=>{
    getSingleUser()
  },[])

  return (
    <form className="Create-form" onSubmit={updateHandler}>
      <div className="Create-form__controls">
      <h5 className="Form-title fw-bold mb-3 text-center ">Enter Information</h5>
        <div className="Create-form__control">
          <label>Name</label>
          <input type="text" value={name} onChange={(event) =>
        setUserName(event.target.value)}/>
        </div>
        <div className="Create-form__control">
          <label>Email</label>
          <input type="email" value={email} onChange={(event) =>
        setUserEmail(event.target.value)}/>
        </div>
        <div className="Create-form__control">                                                                                   
          <label>Age</label>
          <input type="number" value={age} onChange={(event) =>
        setUserAge(event.target.value)} />
        </div>
        <div className="Create-form__actions">
          <button type="submit">Submit</button>
        </div>
      </div>
    </form>
  )
}

export default Update
