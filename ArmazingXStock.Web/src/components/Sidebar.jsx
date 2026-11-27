import '../App.css' 
import Sidebar from './components/Sidebar'
import { MdDashboard } from "react-icons/md";

function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-header">
        {/* Nome e logotipo */}
    </div>

    <nav className="sidebar-nav">
        <ul>
            <li>
                <a href="#">
                <div className="sidebar-item">
                <MdDashboard className="sidebar-icon" />
                Dashboard
                </div>
                </a>
            </li>
        </ul>
    </nav>
</aside>
    )

}

export default Sidebar
