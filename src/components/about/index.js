import React from 'react'
import { Link } from 'gatsby'

import { aboutMe, contact } from './text'

import profilePic from '../../assets/images/profilepic.jpg'

const About = () => (
  <section id="about">
    <div className="row">
      <div className="three columns">
        <img className="profile-pic" src={profilePic} alt="Joel Detweiler" />
      </div>
      <div className="nine columns main-col">
        <h2>About Me</h2>
        <p>{aboutMe}</p>
        <div className="row">
          <div className="columns contact-details">
            <h2>Contact Details</h2>
            <p className="address">
              <span style={{ display: 'block' }}>{contact.name}</span>
              <span style={{ display: 'block' }}>{contact.address}</span>
              <span style={{ display: 'block' }}>{contact.email}</span>
            </p>
          </div>
          <div className="columns download">
            <p>
              <Link to="/resume" className="button">
                View Resume
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
)

export default About
