import { useState } from 'react'
import './App.css'

function App() {
  const [ambiente, setAmbiente] = useState('')
  const [comprimento, setComprimento] = useState('')
  const [largura, setLargura] = useState('')
  const [area, setArea] = useState('')
  const [erro, setErro] = useState('')

function calcularArea(event) {
    event.preventDefault()

    setErro('')
    setArea(null)

    const comprimentoNumero = Number(comprimento)
    const larguraNumero = Number(largura)

    if (!ambiente.trim()) {
      setErro('Digite um nome válido para o ambiente.')
      return
    }

    if (
      comprimento === '' ||
      largura === '' ||
      comprimentoNumero <= 0 ||
      larguraNumero <= 0
    ) {
      setErro('Digite valores maiores que zero para comprimento e largura.')
      return
    }

    const area = comprimentoNumero * larguraNumero

    setArea({
      ambiente: ambiente,
      comprimento: comprimentoNumero,
      largura: larguraNumero,
      resultado: area
    })
  }

  function Reiniciar() {
    setAmbiente('')
    setComprimento('')
    setLargura('')
    setArea('')
    setErro('')
  }

  return (
    <div className="container">
      <h1>Cálculo da Área</h1>

{/* Esse on change é para quando o usuario troca o valor] */}
      <form onSubmit={calcularArea}>
        <label>
            Nome do ambiente:
            </label>
        <input
          type="text"
          value={ambiente}
          
          onChange={(e) => setAmbiente(e.target.value)}
          placeholder="Digite o nome do ambiente"
        />

        <label>
            Comprimento (metros):
        </label>
        <input
          type="number"
          min="0"
          step="0.01"
          value={comprimento}
          onChange={(e) => setComprimento(e.target.value)}
          placeholder="Ex: 5"
        />

        <label>
            Largura (metros):
        </label>
        <input
          type="number"
          min="0"
          step="0.01"
          value={largura}
          onChange={(e) => setLargura(e.target.value)}
          placeholder="Ex: 4"
        />

        <div className="botoes">
          <button type="submit">
            Calcular área
            </button>

          <button type="button" onClick={Reiniciar}>
            Limpar
          </button>
        </div>
      </form>

      {erro && <p className="erro">{erro}</p>}

      {area && (
        <div className="resultado">
          <h2>Resultado</h2>

          <p>
            Ambiente: <strong>{area.ambiente}</strong>
          </p>

          <p>
            Comprimento: <strong>{area.comprimento} m</strong>
          </p>

          <p>
            Largura: <strong>{area.largura} m</strong>
          </p>

          <p>
            Área: <strong>{area.resultado.toFixed(2)} m²</strong>
          </p>

          <p>
            Cálculo: {area.comprimento} × {area.largura} ={' '}
            <strong>{area.resultado.toFixed(2)} m²</strong>
          </p>
        </div>
      )}
    </div>
  )
}

export default App

