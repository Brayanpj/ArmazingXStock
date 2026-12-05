import '../App.css'


function SidebarItem(props) {
    return (
       <li>
    <a className="sidebar-link" href={props.link}>
        {props.icone}
        <span className="sidebar-texto">{props.texto}</span>
    </a>
</li>
    );
} 
export default SidebarItem;