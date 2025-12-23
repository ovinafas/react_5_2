// src/components/about-us/about-us.jsx
import React, { useContext } from 'react';
import Header from '../header/header';
import { UserContext } from '../context/context';

function AboutUs() {
  const user = useContext(UserContext);

  return (
    <div>
      <Header />

      <div style={{ textAlign: 'center', background: 'khaki', height: '1000px', padding: '50px' }}>
        <h2>لوازم فروشگاه خانگی</h2>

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
  );
}

export default AboutUs;
