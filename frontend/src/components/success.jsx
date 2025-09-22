/* eslint-disable react/no-unknown-property */
/* eslint-disable no-unused-vars */
import {Link,NavLink} from "react-router-dom"
import React from 'react'
import img from '../assets/icon-success.svg'
import './success.css'
function Success() {
    return (
        <div className='wrapper'>
        <div className="success-container">
            <div className="success-img">
                <img src={img} alt="img" />
            </div>
            <h1 id="success-heading">Thanks for <br />subscribing</h1>
            <p id="success-para">A confirmation email has been sent to <i></i>.<br />Please open it and click the button inside to confirm your subscription.</p>
            <Link to="/" className="success-btn">Dismiss message</Link>
        </div>
        </div>
    )
}

export default Success
