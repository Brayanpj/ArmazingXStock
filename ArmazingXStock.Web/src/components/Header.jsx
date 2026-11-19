import '../App.css'
import { CiSearch } from "react-icons/ci";


function Header() {
    return(
       <header>
        <div className="global-search">
         <CiSearch/> 
         <input className="search-input"
         type="text" 
         placeholder="Pesquisar no sistema"/>
        </div>
       </header>
    ) 
    
} 
export default Header