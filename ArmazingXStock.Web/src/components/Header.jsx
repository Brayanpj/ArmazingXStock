import '../App.css'
import { CiSearch } from "react-icons/ci";


function Header() {
    return(
       <header>
        <div className="global-search"> 
            <div className="search-container">
             <CiSearch className="search-icon" />
             
          <input
        className="search-input"
        type="text"
        placeholder="Pesquisar no sistema"
        
    /> 
    </div>
        <button 
        className='btn-consultar-produtos'>Pesquisar
        </button>
        </div>
       </header>
    ) 
    
} 
export default Header