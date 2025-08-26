import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router'

const CreateUser = () => {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [psw1, setPsw1] = useState("")
    const [psw2, setPsw2] = useState("")
    const navigate = useNavigate();
    const handleclick = async(e) => {
        e.preventDefault();
        const emailregix = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const passwordRegix = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        if (!emailregix.test(email)) {
            alert("Please enter the valid email address");
        } else if (psw1 != psw2) {
            alert("Passwords do not match");
        } else if (!passwordRegix.test(psw1)) {
            alert("Password must be at least 8 characters long, include uppercase, lowercase, number, and special character")
        } else {
            const response = await axios.put(`https://vickycnk.pythonanywhere.com/supermarket/createuser/`,{
                Name:name,
                Email:email,
                Pw1:psw1,
            })
            alert("✅ Form submitted successfully!");
            navigate('/Login');
        }
    }
  return (
    <div className="container mt-5">            
        <h3>Create User</h3>
        <form onSubmit={handleclick} style={{maxWidth:"250px"}}>
            <label htmlFor="">Name:</label>
            <input type="text" className='form-control' onChange={(e)=>setName(e.target.value)} />
            <label htmlFor="">Email:</label>
            <input type="email" className='form-control' onChange={(e)=>setEmail(e.target.value)}/>
            <label htmlFor="">Password:</label>
            <input type="password" className='form-control' onChange={(e)=>setPsw1(e.target.value)}/>
            <label htmlFor="">Confirm Password:</label>
            <input type="password" className='form-control' onChange={(e)=>setPsw2(e.target.value)}/>
            <button className="btn btn-primary mt-3" type='submit'>Submit</button>
        </form>
    </div>
  )
}

export default CreateUser
