import { useState } from 'react'
import { cadastrar, entrar, salvarSessao } from '../api.js'
import { NOME } from '../marca.js'
import EspadaLogo from '../components/EspadaLogo.jsx'
import '../login.css'

export default function Login({ onEntrar }) {
  const [modo, setModo] = useState('entrar') // 'entrar' ou 'cadastrar'
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)

  const cadastrando = modo === 'cadastrar'

  async function enviar(evento) {
    evento.preventDefault()
    setErro('')
    setCarregando(true)
    try {
      if (cadastrando) await cadastrar(nome, email, senha)
      const { token, usuario } = await entrar(email, senha)
      salvarSessao(token, usuario)
      onEntrar(usuario)
    } catch (e) {
      setErro(e.message)
    } finally {
      setCarregando(false)
    }
  }

  function trocarModo() {
    setModo(cadastrando ? 'entrar' : 'cadastrar')
    setErro('')
  }

  return (
    <div className="wt-tela">
      <main className="wt-login">
        <h1 className="wt-marca">
          <EspadaLogo />
          {NOME}
        </h1>
        <p className="wt-subtitulo">Conclua tarefas, ganhe XP e leve o aventureiro até o castelo.</p>

        <form className="wt-pergaminho" onSubmit={enviar}>
          <h2>{cadastrando ? 'Criar conta' : 'Entrar'}</h2>

          {cadastrando && (
            <label>
              Nome
              <input value={nome} onChange={(e) => setNome(e.target.value)} required maxLength={100} />
            </label>
          )}

          <label>
            E-mail
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>

          <label>
            Senha
            <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} required />
          </label>

          {cadastrando && (
            <p className="wt-dica">Use 8 ou mais caracteres, com uma maiúscula, um número e um símbolo.</p>
          )}

          {erro && (
            <p className="wt-erro" role="alert">
              {erro}
            </p>
          )}

          <button className="wt-botao" type="submit" disabled={carregando}>
            {carregando ? 'Aguarde...' : cadastrando ? 'Criar conta e entrar' : 'Entrar'}
          </button>

          <button className="wt-link" type="button" onClick={trocarModo}>
            {cadastrando ? 'Já tenho conta' : 'Ainda não tenho conta'}
          </button>
        </form>
      </main>
    </div>
  )
}
