import { useState } from 'react'
import './App.css'

function App() {
  const [objValue, setObjValue] = useState({ login: '', email: '', password: '' })
  const [checkValues, setCheckValue] = useState({ login: false, email: false, password: false })

  const loginRegex = /^[a-zA-Z0-9_]{3,16}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

  const check = () => {
    setCheckValue({
      login: loginRegex.test(objValue.login),
      email: emailRegex.test(objValue.email),
      password: passwordRegex.test(objValue.password)
    })
  }

  const getValuesInput = (ev: any) => {
    setObjValue({ ...objValue, [ev.target.name]: ev.target.value })
    check()
    console.log(objValue)
    console.log(checkValues)
  }

  const buttonCkeck = Object.values(checkValues).every((item) => item)

  return (
    <>
      <form>
        <input type="text" name="login" onChange={getValuesInput} />
        <p>{checkValues.login ? 'RIGTH' : 'WRONG'}</p>
        <input type="text" name="email" onChange={getValuesInput} />
        <p>{checkValues.email ? 'RIGTH' : 'WRONG'}</p>
        <input type="text" name="password" onChange={getValuesInput} />
        <p>{checkValues.password ? 'RIGTH' : 'WRONG'}</p>
        <button disabled={!buttonCkeck}>SEND</button>
      </form>
    </>
  )
}

export default App
