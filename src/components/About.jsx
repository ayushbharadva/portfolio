import React from 'react';
import '../styles/About.scss';
import profile from '../assets/images/profile.png';

function About() {
  return (
    <div className='about-container'>
      <div className="text-container">
        <h1>Hi 👋,</h1>
        <h1 className='gradient-name'>I'm Ayush Bharadva</h1>
        <h1>I'm a Frontend developer</h1>
      </div>
      <div className="image-container">
        <img src={profile} alt="Profile" className='profile-image' />
      </div>
    </div>
  );
}

export default About;