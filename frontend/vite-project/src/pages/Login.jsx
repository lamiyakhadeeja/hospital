import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Login(){

 const [email,setEmail] = useState("");
 const [password,setPassword] = useState("");

 const navigate = useNavigate();

 const handleLogin = async () => {

   const res = await api.post("/auth/login",{
     email,
     password
   });

   localStorage.setItem("token", res.data.token);
   localStorage.setItem("role", res.data.user.role);

   navigate("/dashboard");
 };

 return(

<div
 style={{
   height: "100vh",
   width: "100vw",
   display: "flex",
   justifyContent: "center",
   alignItems: "center",
   background: "linear-gradient(135deg,#0f172a,#1e293b)",
   fontFamily: "Arial"
 }}
>     <div
      style={{
        width:"320px",
        padding:"30px",
        borderRadius:"10px",
        background:"#1e1e1e",
        boxShadow:"0 0 15px rgba(0,0,0,0.5)",
        textAlign:"center"
      }}
     >

       <h2 style={{color:"#fff",marginBottom:"20px"}}>
         Hospital Login
       </h2>

       <input
        placeholder="Email"
        onChange={(e)=>setEmail(e.target.value)}
        style={{
          width:"100%",
          padding:"10px",
          marginBottom:"15px",
          borderRadius:"5px",
          border:"none",
          outline:"none"
        }}
       />

       <input
        type="password"
        placeholder="Password"
        onChange={(e)=>setPassword(e.target.value)}
        style={{
          width:"100%",
          padding:"10px",
          marginBottom:"20px",
          borderRadius:"5px",
          border:"none",
          outline:"none"
        }}
       />

       <button
        onClick={handleLogin}
        style={{
          width:"100%",
          padding:"10px",
          borderRadius:"5px",
          border:"none",
          background:"#4CAF50",
          color:"#fff",
          fontWeight:"bold",
          cursor:"pointer"
        }}
       >
        Login
       </button>

     </div>

   </div>

 );

}

export default Login;

