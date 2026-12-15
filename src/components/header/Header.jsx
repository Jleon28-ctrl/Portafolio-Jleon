import "./Header.css"
import Main from "../main/Main"
import logo from "../../assets/icono.png"
import About from "../about/About"

const Header = () => {
    return (
        <header>
            <nav className="navbar__container">
                <figure className="navbar__logo">
                    <img src={logo} alt="Logo"/>
                </figure>
                <ul className="navbar__menu">
                    <li><a href="#">Inicio</a></li>
                    <li><a href="#">Sobre mi</a></li>
                    <li><a href="#">Proyectos</a></li>
                    <li><a href="#">Contacto</a></li>
                    <li><a href="#">Ingresar</a></li>
                    <li><a href="#">Registrarse</a></li>
                </ul>
            </nav>
            <Main/>
            <About/>
        </header>
    )
}

export default Header