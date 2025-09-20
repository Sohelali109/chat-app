import React, { useState } from 'react'
import { FaReact } from 'react-icons/fa'
import _ from 'lodash'
 import './style.css'
const UserLogin = ({setUser}) => {
    const [userName,setUserName] = useState()
    const handleUser = ()=>{
        if(!userName) return;
        localStorage.setItem('user' , userName)
        setUser(userName)
        localStorage.setItem('avatar', 'https://picsum.photos/id/${_.random(1,1000)}/200/300')
    }
  return (
    <div className='login_container'>
      <div className='login_title'>
        <FaReact/>
        <h1>Chat App</h1>
      </div>
      <div className='login_form'>
      <input type="text" placeholder='Enter a Unique Name' onChange={(e)=>{setUserName(e.target.value)}} />
      <button onClick={handleUser}>Login</button>
      </div>
    </div>
  )
}

export default UserLogin
