import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {
    const [name, setName]=useState("")
    const navigate =useNavigate()

    const submit=(e)=>{
         e.preventDefault()

    if(name.toLowerCase() === "ashif"){
        navigate("/admin")
    }
    else{navigate("/user")}}

  return (
    <div>
        <form onSubmit={submit}>
<input type="text" 
placeholder='typee.....'
value={name}
onChange={(e)=>setName(e.target.value)}
/>   

<button type='submit'>sub</button>
        </form>




 </div>
  )
}
export default Login