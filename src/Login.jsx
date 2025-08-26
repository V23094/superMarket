import axios from 'axios';
import { useAuth } from './AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

const Login = () => {
    const { setIsLoggedIn } = useAuth();
    const navigate = useNavigate();

    const [UserName, setUserName] = useState("")
    const [Password, setPassword] = useState("")
    const [message, setMessage] = useState("")

    const handlesub = async (e) => {
    e.preventDefault();
    console.log(UserName, Password);

    try {
        const response = await axios.put('https://vickycnk.pythonanywhere.com/supermarket/Users', {
            Name: UserName,
            Password: Password
        });

        const msg = response.data.success

        if (msg == "Login successful") {
            setMessage(msg);
            setIsLoggedIn(true);
            setTimeout(() => {
                navigate('/All-Product');
            }, 1000);            
        } else {
            setMessage(msg)
        }        

        } catch (error) {
            console.error("Login error:", error);
            alert("Server error. Please try again.");
        }
    };


    return (
        <div className="container mt-5">            
            <h3>Login Page</h3>
            <form onSubmit={handlesub} style={{maxWidth:"250px"}}>
                {message === "" ? null : (
                <div className="text-success alert alert-success p-2" style={{fontSize:"13px"}} role="alert">
                    {message}
                </div>
                )}
                <label htmlFor="username" className='form-label'>UserName:</label>
                <input type="text" name='user' onChange={e=>setUserName(e.target.value)} className='form-control' />
                <label htmlFor="username" className='form-label'>Password:</label>
                <input type="password" name='password' onChange={e=>setPassword(e.target.value)} className='form-control' />
                <p className='m-0 mt-2' style={{fontSize:"14px"}}>or <Link to='/Createuser' className='text-danger'>create an account</Link></p>
                <button className="btn btn-primary mt-3">Login</button>
            </form>            
        </div>
    );
};

export default Login;