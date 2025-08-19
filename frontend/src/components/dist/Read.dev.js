// import React, { useState } from 'react'
// import { Link } from 'react-router-dom';
// const Read = () => {
//   const [data,setData] = useState();
//   const getData = async()=>{
//     const response = await fetch("http://localhost:4000/")
//     const result = await response.json()
//     if (!response.ok){
//       console.log(result.error);
//     }
//     if(response.ok){
//       setData(result)
//     }
//   }
//   return (
//   <div className="card shadow rounded-4 border" style={{ maxWidth: '24rem', margin: '1rem auto', padding: '1.5rem' }}>
//   <h5 className="card-title fw-bold mb-4 text-center">User Information</h5>
//   <div className="mb-3">
//     <label className="form-label">Name</label>
//     <input type="text" className="form-control mb-3" placeholder="Enter name"/>
//     <label className="form-label">Email</label>
//     <input type="email" className="form-control mb-3"  placeholder="Enter email"/>  
//     <label className="form-label">Age</label>
//     <input
//       type="number"
//       className="form-control"
//       placeholder="Enter age"
//     />
//   </div>
//   <div className="d-flex gap-3 justify-content-end mt-3">
//     <button className="btn btn-danger btn-sm">
//       Delete
//     </button>
//     <button className="btn btn-success btn-sm">
//       Update
//     </button>
//   </div>
// </div>
//   )
// }
// export default Read
"use strict";