import '../App.css'  
import SidebarItem from './SidebarItem'; 
import { MdDashboard } from "react-icons/md"; 


function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-header">
        {/* Nome e logotipo */}
    </div>

    <nav className="sidebar-nav">
        <ul>
        <SidebarItem
        texto="Dashboard" 
        icone={<MdDashboard className="sidebar-icone" />}
        link="/"
            />
        </ul>
    </nav>
</aside>
    )

}

export default Sidebar
