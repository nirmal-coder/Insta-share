import {useState, useEffect} from 'react'
import Cookies from 'js-cookie'
import './index.css'

const LoginPage = props => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState(null)

  const {history} = props

  const successLogin = jwtToken => {
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    history.replace('/')
  }

  const handleLogin = async event => {
    event.preventDefault()

    const userDetails = {
      username,
      password,
    }

    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch(url, options)
    console.log(response)
    if (response.ok) {
      const data = await response.json()
      console.log(data)
      successLogin(data.jwt_token)
      setErrorMsg('')
    } else {
      const errorData = await response.json()
      setErrorMsg(errorData.error_msg)
      console.log(errorData.error_msg)
    }
  }

  useEffect(() => {
    if (Cookies.get('jwt_token') !== undefined) {
      history.replace('/')
    }
  }, [history])

  return (
    <div className='LoginPage_container'>
      <form className='login_form' onSubmit={handleLogin}>
        <div className='login_form--header'>
          <img
            src='https://res.cloudinary.com/doov17zaw/image/upload/v1736835089/Insta%20Share%20React-mini-project/Insta_share_logo_s3u8we.png'
            alt='website logo'
          />
          <h1>Insta Share</h1>
        </div>
        <div className='input_container'>
          <label htmlFor='username'>USERNAME</label>
          <br />
          <input
            type='text'
            placeholder='username'
            id='username'
            value={username}
            name='username'
            required
            onChange={e => setUsername(e.target.value)}
          />
        </div>
        <div className='input_container'>
          <label htmlFor='password'>PASSWORD</label>
          <br />
          <input
            type='password'
            placeholder='password'
            id='password'
            name='password'
            value={password}
            required
            onChange={e => setPassword(e.target.value)}
          />
        </div>
        {errorMsg && <p className='error_msg'>{`*${errorMsg}`}</p>}
        <button type='submit'>Login</button>
      </form>
      <img
        src='https://res.cloudinary.com/doov17zaw/image/upload/v1736835142/Insta%20Share%20React-mini-project/login_Illustration_c7bd43.png'
        alt='website login'
        className='login_banner'
      />
    </div>
  )
}

export default LoginPage
