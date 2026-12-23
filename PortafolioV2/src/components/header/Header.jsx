import "./Header.css"
import { Routes, Route, NavLink, useLocation } from "react-router-dom"
import { useEffect } from "react"
import Main from "../main/Main"
import logo from "../../assets/icono.png"
import About from "../about/About"
import Project from "../projects/Project"
import Contact from "../contact/Contact"
import Footer from "../footer/Footer"
import Login from "../../pages/Login/Login"
import Register from "../../pages/register/Register"
import Dashboard from "../../pages/dashboard/Dashboard"

const ScrollToHash = () => {
    const { hash } = useLocation()

    useEffect(() => {
        if (hash) {
            const el = document.querySelector(hash)
            if (el) {
                el.scrollIntoView()
            }
        }
    }, [hash])

    return null
}

const Header = () => {
    return (
        <header>
            <ScrollToHash />
            <nav className="navbar__container">
                <figure className="navbar__logo">
                    <img src={logo} alt="Logo" />
                </figure>
                <ul className="navbar__menu">
                    <li><NavLink to="/#inicio">Inicio</NavLink></li>
                    <li><NavLink to="/#sobre-mi">Sobre mi</NavLink></li>
                    <li><NavLink to="/#proyectos">Proyectos</NavLink></li>
                    <li><NavLink to="/#contacto">Contacto</NavLink></li>
                    <li><NavLink to="/ingresar">Ingresar</NavLink></li>
                    <li><NavLink to="/registrarse">Registrarse</NavLink></li>
                    <li><NavLink to="/dashboard">Dashboard</NavLink></li>
                </ul>
            </nav>

            <Routes>
                <Route
                    path="/"
                    element={
                        <>
                            <Main />
                            <About />
                            <Project />
                            <Contact />
                            <Footer />
                        </>
                    }
                />
                <Route path="/ingresar" element={<Login />} />
                <Route path="/registrarse" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
        </header>
    )
}

export default Header