import React from 'react'

import  { useContext } from 'react';
import Header from '../header/header';
import { UserContext } from '../context/context';

function Contactus() {

  const user = useContext(UserContext);

  return (
      <div>

    <Header  />

    <div  style={{textAlign:'center'  , background:'khaki' , height:'1000px', padding:'200px',}}>
        ارتباط  با  ما  از  طریق  :
        <br></br>
        Email   :   test@example.com  
         <br></br>
        Telphone :   09100000000


        {user ? (
          <ul style={{ listStyle: 'none' }}>
            <li>{user.name}</li>
            <li>{user.family}</li>
            <li>{user.role}</li>
          </ul>
        ) : (
          <p>کاربری یافت نشد</p>
        )}
      
    </div>

    </div>
  )
}

export default Contactus
