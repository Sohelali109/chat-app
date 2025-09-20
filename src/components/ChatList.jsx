import React from 'react'

const ChatList = ({chats}) => {
  const user = localStorage.getItem('user')
    function Senderchat({message,username,avatar}){
        return(
            <div className='chat_sender'>
                <img src={avatar} alt="" />
                <p>
                    <strong>{username}</strong> <br />
                       {message}
                </p>
            </div>
        )
    }
      function Receiverchat({message,username,avatar}){
        return(
            <div className='chat_receiver'>
                <img src={avatar} alt="" />
                <p>
                    <strong>{username}</strong> <br />
                       {message}
                </p>
            </div>
        )
    }
  return (
    <div className='chats_list'>
      {chats.map((chat, index)=>{
         if(chat.user===user){
             return <Senderchat
             key={index}
             message ={chat.message}
              username={chat.user}
              avatar = {chat.avatar}/>
         }
         else{
          return <Receiverchat
             key={index}
             message ={chat.message}
              username={chat.user}
              avatar = {chat.avatar}/>
         }
      })}
     
      
    </div>
  )
}

export default ChatList
