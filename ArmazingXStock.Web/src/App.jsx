import Header from './components/Header'
import './App.css'

function App() {

  return (
    <>  
        <Header />

        <h1>ArmazingXStock</h1> 
        <p>Gerenciamento de estoque</p>
        <button 
        className='btn-consultar-produtos'>Pesquisar
        </button>
        
    </>
  )
}

export default App
