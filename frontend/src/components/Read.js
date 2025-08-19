import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';


const Read = () => {
  const [data, setData] = useState([]);

  

  const getData = async () => {
    try {
      const response = await fetch("http://localhost:4000/");
      const result = await response.json();

      if (!response.ok) {
        console.log(result.error);
      } else {
        setData(result);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }  
};
    

  useEffect(() => {
    getData();
  }, []);

  const deleteHandler =async(id)=>{

    const response = await fetch(`http://localhost:4000/${id}`,{
          method:"DELETE"
    })
    const result = await response.json()

    if(!response.ok){
          console.log(result.error)
        }
        if(response.ok){
          alert("Are you sure you want delete user data.....?")
          
          setTimeout(()=>{
            getData()
          },1000)
        }
      }
  

  return (
    <div className="container py-4">
      <h3 className="text-center mb-4">User Cards</h3>
      
      <div className="d-flex flex-wrap justify-content-center">
        {data.length === 0 && (
          <p className="text-center">No data available</p>
        )}

        {data.map((user) => (
          <div key={user.id} className="card m-3 shadow rounded-4 border" style={{ maxWidth: '300px', padding: '1.5rem' }}>
            <h5 className="card-title fw-bold mb-3 text-center">User Information</h5>
            <div className="card-body text-center">
              <p className="card-text"><strong>Name:</strong> {user.name}</p>
              <p className="card-text"><strong>Email:</strong> {user.email}</p>
              <p className="card-text"><strong>Age:</strong> {user.age}</p>

              <div className="d-flex justify-content-center gap-3 mt-3">
                <Link to={`/${user._id}`} className="btn btn-primary btn-sm">Update</Link>
                <button className="btn btn-danger btn-sm" onClick={()=>deleteHandler(user._id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Read;
