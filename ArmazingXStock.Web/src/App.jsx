import Header from './components/Header' 
import Sidebar from './components/Sidebar' 
import SidebarItem from './components/SidebarItem'
import './App.css'

function App() {

  return (
    <>  
        <Sidebar />
        <Header /> 
        <SidebarItem />

        <h1>ArmazingXStock</h1> 
        <p>Gerenciamento de estoque</p>
    </>
  )
}

export default App
