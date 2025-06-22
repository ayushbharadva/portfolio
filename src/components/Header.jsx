import React from 'react';
import '../styles/Header.scss';
import { useTheme } from '../context/ThemeContext';
import profileImg from '../assets/images/profile.png';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { IoMdMoon } from "react-icons/io";
import { IoSunnyOutline } from "react-icons/io5";
import { IoSunnySharp } from "react-icons/io5";

function Header() {

  const { theme, toggleTheme } = useTheme();

  return (
    <nav className='container'>
      <div className='logo-container'>
        <img className='logo-img' src={profileImg} alt="profile" />
      </div>
      <div className='nav-container'>
        <ul className='nav-links'>
          <li><a className='link-item' href="/">Home</a></li>
          <li><a className='link-item' href="/about">About</a></li>
          <li><a className='link-item' href="/techStack">Tech Stack</a></li>
          <li><a className='link-item' href="/projects">Projects</a></li>
          <li><a className='link-item' href="/contact">Contact</a></li>
        </ul>
        <div className="icon-buttons">
          <a href="https://github.com/ayushbharadva" target="_blank" rel="noopener noreferrer">
            <FaGithub className="icon" />
          </a>
          <a href="https://www.linkedin.com/in/ayushbharadva256/" target="_blank" rel="noopener noreferrer">
            <FaLinkedin className="icon" />
          </a>
          <button onClick={toggleTheme}>
            {theme === 'light' ? <IoSunnySharp className="icon" /> : <IoMdMoon className="icon" />}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Header;