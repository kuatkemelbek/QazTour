import axios from 'axios';
import { useState } from 'react';
import '../App.css'

function Axios(){
const[res, setRes] = useState('')
const [name, setName] = useState('')
const[email, setEmail] = useState ('')
const[user_name,setusername] = useState('')
const[phone,setphone] = useState('')
const[password,setpassword] = useState('')
const[confirum_password,setconfirum_password] = useState('')
 const [error, setError] = useState('');
function send() {
    axios.post('https://68578f9c21f5d3463e557f36.mockapi.io/api/v1/users',{
    name: name,
    email: email,
    user_name: user_name,
    phone: phone,
    password: password,
    confirum_password: confirum_password
    })
   .then((response)=>{
      setRes(response.data.id) })             
                             
      if(!email.includes('@')){
        setError('Email қатесі')
      }else if(/d/.test(name)){
        setError('name тек әріптен тұру керек ')
      }
    }
    return(
      <div className='box'>
        <h1>Register new user</h1>
     <p>name</p>
      <input type="text" onChange={(e)=> setName(e.target.value)} placeholder="name"/>
      <p>email</p>
      <input type="text" onChange={(e) => setEmail(e.target.value)} placeholder="email"/>
      <p>username</p>
      <input type="text"onChange={(e)=> setusername(e.target.value)}  placeholder="username"/>
      <p>phone</p>
      <input type="text" onChange={(e)=> setphone(e.target.value)} placeholder="phone"/>
      <p>password</p>
      <input type="text" onChange={(e) => setpassword(e.target.value)} placeholder="password"/>
      <p>confirm_password</p>
      <input type="text" onChange={(e)=> setconfirum_password(e.target.value)} placeholder="confirm_password"/>
      <button onClick={send}>button</button>
      <p>{error}</p>
       </div>
       )
       }

export default Axios