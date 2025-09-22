/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-empty */
/* eslint-disable no-unused-vars */
import {Link} from 'react-router-dom'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import iconimg from "../assets/icon-list.svg"
import sideimg from "../assets/illustration-sign-up-desktop.svg"
import "./newsletter-style.css"
import Success from './success'

function Newsletter() {

    const ref = useRef('jip@gmail.com')
    const [email, setEmail] = useState("")
    const [flagArray, setflagArray] = useState([false, false, false])
    const [flag,setFlag]=useState(false)

    const handleSubmit = () => {
        const str=""+ref.current.value;
        setEmail(str)
        if (!(flagArray[0] && flagArray[1] && flagArray[2])) {
            alert("kindly tick all radio checks before submit");
        }
        else if (str === '') {
            alert("kindly enter email before submit");
        }
        else setFlag(true)
    }

    return (
        <div className='wrapper'>
            <div className='newsletter-container'>
                <div className="newsletter-description">
                    <h1 className='newsletter-heading'>Stay updated!</h1>
                    <p className='newsletter-intro-para'>Join 60,000+ product managers receiving monthly <br />updates on:</p>
                    <form className='newsletter-form-termCondition'>
                        <input checked={flagArray[0]} onClick={() => { setflagArray(([a, b, c]) => [!a, b, c]) }} className='newsletter-input-field' type="radio" id="op1" value="" />
                        <label className='newsletter-label-field' htmlFor="opt1" id="opLabel">Product discovery and building what matters</label><br /><br />
                        <input checked={flagArray[1]} onClick={() => { setflagArray(([a, b, c]) => [a, !b, c]) }} className='newsletter-input-field' type="radio" id="op2" />
                        <label className='newsletter-label-field' htmlFor="opt2" id="opLabel">Measuring to ensure updates are a success</label><br /><br />
                        <input checked={flagArray[2]} onClick={() => { setflagArray(([a, b, c]) => [a, b, !c]) }} className='newsletter-input-field' type="radio" id="op3" />
                        <label className='newsletter-label-field' htmlFor="opt3" id="opLabel">And much more!</label><br /><br />
                        <br /><br /><br />
                        <label className='newsletter-label-field' id="input-Email-Label" htmlFor="email">Email Address</label>
                        <br />
                        <input ref={ref} className='newsletter-input-field' type="email" id='email' />
                        <br /><br /><br />
                        <Link to={flag?"/success":"/"}>
                        <button onClick={handleSubmit} type='submit' id="submit-btn" >Subscribe to monthy newsletter</button>
                        </Link>
                    </form>
                </div>
                <div className='newsletter-img'>
                    <img src={sideimg} alt="img" />
                </div>

            </div>
        </div>
    )
}

export default Newsletter
