import { useState } from 'react';
import './homework.css'

function HomeWork() {
  const [isRegister, setRegister] = useState(false);
  const [isLogin, setLogin] = useState(false);

  return (
    <div >
      {isRegister ? (
        <div id='register'>
          <h1>Register Form</h1>
          <input type="text" name="" value="" />
          <input type="text" name="" value="" />
          <button type="button" onClick={() => setRegister(!isRegister)}>
            Register
          </button>
        </div>
      ) : isLogin ? (
        <div id='login'>
          <h1>Бастапқы бетке қош келдіңіз</h1>
          <button type="button" onClick={() => setLogin(!isLogin)}>
            Log out
          </button>
        </div>
      ) : (
        <div id='frist page'>
          <h1>Жүйеге кіру қажет</h1>
          <button onClick={() => setLogin(!isLogin)}>login</button>
          <button onClick={() => setRegister(!isRegister)}>register</button>
        </div>
      )}
    </div>
  );
}

export default HomeWork;