import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'

import './index.css'

class Login extends Component {
  state = {
    userName: '',
    passWord: '',
    errMsg: '',
  }

  changeName = event => {
    this.setState({userName: event.target.value})
  }

  changePassword = event => {
    this.setState({passWord: event.target.value})
  }

  onSubmitSuccess = jwtToken => {
    const {history} = this.props

    Cookies.set('jwt_token', jwtToken, {expires: 30, path: '/'})

    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    const msg = `*${errorMsg}`
    this.setState({errMsg: msg})
  }

  loginBtnclicked = async event => {
    event.preventDefault()
    const {userName, passWord} = this.state
    const userData = {
      username: userName,
      password: passWord,
    }

    const apiUrl = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userData),
    }

    try {
      const response = await fetch(apiUrl, options)
      const data = await response.json()
      if (response.ok === true) {
        this.onSubmitSuccess(data.jwt_token)
      } else {
        this.onSubmitFailure(data.error_msg)
      }
    } catch (err) {
      console.log(err)
    }
  }

  render() {
    const token = Cookies.get('jwt_token')
    console.log(token)
    if (token !== undefined) {
      return <Redirect to="/" />
    }
    const {userName, passWord, errMsg} = this.state

    return (
      <div className="login-main-container">
        <div className="login-inner-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="login-website-logo"
          />
          <form className="form-container" onSubmit={this.loginBtnclicked}>
            <div className="login-input-container">
              <label className="login-label" htmlFor="username">
                USERNAME
              </label>
              <input
                id="username"
                type="text"
                placeholder="Username"
                className="login-input-box"
                value={userName}
                onChange={this.changeName}
              />
            </div>
            <div className="login-input-container">
              <label className="login-label" htmlFor="password">
                PASSWORD
              </label>
              <input
                id="password"
                type="password"
                placeholder="Password"
                className="login-input-box"
                value={passWord}
                onChange={this.changePassword}
              />
            </div>
            <button className="login-button" type="submit">
              Login
            </button>
            <p className="error-msg">{errMsg}</p>
          </form>
        </div>
        <div className="credentials">
          <h1 className="cred-content">Username : rahul</h1>
          <p className="cred-content">Password : rahul@2021</p>
          <p>(Use this credentials)</p>
        </div>
      </div>
    )
  }
}

export default Login
