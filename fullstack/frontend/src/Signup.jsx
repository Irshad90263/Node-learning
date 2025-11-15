import { useState } from "react"
import { useNavigate } from "react-router-dom";
import axios from 'axios';

export function Signup() {

    const [signupData, setFormData] = useState({ username: "", email: "", password: "" });

    // const postData= async()=>{
    //     const res=await axios.post('http://localhost:3000/save',signupData,{
    //         headers:{
    //             "conten"
    //         }
    //     })
    //     console.log(res);
    // }
    const navigate = useNavigate()
    const handlechange = (e) => {

        setFormData({ ...signupData, [e.target.name]: e.target.value })
    }
    const handelSubmit = async (e) => {
        e.preventDefault();
        if (!signupData.username || !signupData.email || !signupData.password) {
            alert("Error", "Please fill all fields", "error");
            return;
        }
        // Save in localStorage
        // localStorage.setItem("signupData",JSON.stringify(signupData));
        console.log(signupData);
        try {
           await axios.post('http://localhost:3001/save', signupData, {
                headers: {
                    "Content-Type": "text/json"
                }
            })
            alert("Success", "Signup successfull!", "success");
            setFormData({ username: "", email: "", password: "" });
            navigate('/login')
        } catch (error) {
            console.log(error)
        }
    };
    return (
        <>
            <h1>Signup</h1>
            <form onSubmit={handelSubmit}>
                <label>UserName</label>
                <input type="text" name="username" value={signupData.username} onChange={handlechange} placeholder="Enter Your Name" /> <br /><br />
                <label>Email</label>
                <input type="text" name="email" value={signupData.email} onChange={handlechange} placeholder="Enter Your Email" /> <br /><br />
                <label>Password</label>
                <input type="text" name="password" value={signupData.password} onChange={handlechange} placeholder="Enter Your Password" /> <br /><br />
                <button type="submit">Signup</button>
            </form>
        </>
    )
};