import React, { useEffect, useState } from 'react'
import ChatList from './ChatList'
import InputText from './InputText'
import UserLogin from './UserLogin'
import socketIOClient from "socket.io-client";

const ChatContainer = () => {
    const [user,setUser] = useState(localStorage.getItem('user'))
    const socketio = socketIOClient('http://localhost:3002')

    const [chats,setChats] = useState([])

    useEffect(()=>{
      socketio.on("chat",(chats)=>{
        setChats(chats)
      });
    });

    const sendToSocket = (chat)=>{
      socketio.emit('chat', chat)
    }
    const addMessage= (chat)=>{
     const newchat = {...chat,
       user:localStorage.getItem('user'),
       avatar:localStorage.getItem('avatar'),

      };
      setChats([...chats,newchat])
      sendToSocket([...chats,newchat])
    }
    const Logout = ()=>{
      localStorage.removeItem("user")
      localStorage.removeItem('avatar')
      setUser('')
    }
  return (
    <div>
        {user?(
      <div>
        <div className='chats_header'>
            <h4>
               username:{user}
            </h4>
            <p className='chats_logout'onClick={Logout}>
                <strong>Logout</strong>
            </p>
        </div>
        <ChatList chats= {chats}/>
        <InputText addMessage={addMessage}/>
      </div>
      ):
      <UserLogin setUser = {setUser}/>
      }
    </div>
  )
}

export default ChatContainer
