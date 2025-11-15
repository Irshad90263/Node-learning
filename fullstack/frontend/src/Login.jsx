import { useState } from "react"
import { useNavigate } from "react-router-dom";
import axios from 'axios';

export function Login() {
    // const postData= async()=>{
    //     const res=await axios.post('http://localhost:3000/save',signupData,{
    //         headers:{
    //             "conten"
    //         }
    //     })
    //     console.log(res);
    // }
    const navigate = useNavigate()
    const [signupData, setFormData] = useState({ username: "", password: "" });
    const handlechange = (e) => {
        setFormData({ ...signupData, [e.target.name]: e.target.value })
    }
    const handelSubmit = async (e) => {
        e.preventDefault();
        if (!signupData.username || !signupData.password) {
            Swal.fire("Error", "Please fill all fields", "error");
            return;
        }
        // Save in localStorage
        // localStorage.setItem("signupData",JSON.stringify(signupData));
        console.log(signupData);
        try {
           await axios.post('http://localhost:3001/login', signupData, {
                headers: {
                    "Content-Type": "text/json"
                }
            })
            alert("Success");
            setFormData({ username: "", password: "" });
            navigate('/show')
        } catch (error) {
            console.log(error,"no user match")
        }
    };
    return (
        <>
            <h1>Signup</h1>
            <form onSubmit={handelSubmit}>
                <label>UserName</label>
                <input type="text" name="username" value={signupData.username} onChange={handlechange} placeholder="Enter Your Name" /> <br /><br />
                <label>Password</label>
                <input type="text" name="password" value={signupData.password} onChange={handlechange} placeholder="Enter Your Password" /> <br /><br />
                <button type="submit">Signup</button>
            </form>
        </>
    )
};