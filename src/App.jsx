import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [usuario, setUsuario] = useState(null)

  useEffect(() => {
    console.log("Página carregada com sucesso!");
  }, []);
  
  useEffect(() => {
    if (usuario) {
      alert("Dados enviados com sucesso!" + " Nome: " + usuario.name + " E-mail: " + usuario.email);
    }
  }, [usuario]);


  return (
    <div className="App">
      <form onSubmit={(e) => {e.preventDefault(); setUsuario({ name: name, email: email })}}>
        <div>
          <label htmlFor="name">Nome:</label>
          <input type="text" id="name" name="name" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <button type="submit">Enviar</button>
        </div>
      </form>
    </div>
  )
}

export default App
