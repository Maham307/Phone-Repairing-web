import React, { useContext, useState } from 'react'
import './Login.css'
import cross from "../Assets/cross.webp"
import { StoreContext } from '../Context/Contax'
import axios from 'axios'

const Loginpopup = ({ setShowLogin }) => {
  const { url, setToken } = useContext(StoreContext)

  const [currentstate, setCurrentState] = useState("Login")
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  })

  const onChangeHandler = (event) => {
    const { name, value } = event.target
    setData((prev) => ({ ...prev, [name]: value }))
  }

  const onLogin = async (event) => {
    event.preventDefault()
    let newURL = url
    if (currentstate === "Login") {
      newURL += "/api/user/login"
    } else {
      newURL += "/api/user/register"
    }

    try {
      const response = await axios.post(newURL, data)

      if (response.data.success) {
        setToken(response.data.token)
        localStorage.setItem("token", response.data.token)
        setShowLogin(false)
      } else {
        alert(response.data.message)
      }
    } catch (err) {
      console.error(err)
      alert("Something went wrong, please try again.")
    }
  }

  return (
    <div className='login-popup'>
      <form onSubmit={onLogin} className="login-popup-container">
        <div className="login-popup-title">
          <h2>{currentstate}</h2>
          <img onClick={() => setShowLogin(false)} src={cross} alt='' />
        </div>
        <div className="login-popup-inputs">
          {currentstate === "Login" ? null : (
            <input
              name='name'
              onChange={onChangeHandler}
              value={data.name}
              type='text'
              placeholder='Your Name'
              required
            />
          )}

          <input
            name='email'
            onChange={onChangeHandler}
            value={data.email}
            type='email'
            placeholder='Your Email'
            required
          />
          <input
            name='password'
            onChange={onChangeHandler}
            value={data.password}
            type='password'
            placeholder='Password'
            required
          />
        </div>

        <button type='submit'>
          {currentstate === "Sign Up" ? "Create Account" : "Login"}
        </button>

        <div className="login-popup-condition">
          <input type='checkbox' required />
          <p>By continuing, I agree to the terms of use and privacy policy.</p>
        </div>

        {currentstate === "Login" ? (
          <p>
            Create a new account?
            <span onClick={() => setCurrentState("Sign Up")}> Click here.</span>
          </p>
        ) : (
          <p>
            Already have an account?
            <span onClick={() => setCurrentState("Login")}> Login here.</span>
          </p>
        )}
      </form>
    </div>
  )
}

export default Loginpopup
