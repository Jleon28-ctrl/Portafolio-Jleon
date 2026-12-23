import { Link } from "react-router-dom"
import "./Dashboard.css"

const Dashboard = () => {
    return (
        <section className="dashboard__section">
            <aside className="dashboard__sidebar">
                <h2 className="dashboard__logo">Panel</h2>
                <nav className="dashboard__nav">
                    <a href="#" className="dashboard__link active">Inicio</a>
                    <a href="#" className="dashboard__link">Proyectos</a>
                    <a href="#" className="dashboard__link">Mensajes</a>
                    <a href="#" className="dashboard__link">Configuración</a>
                </nav>
                <Link to="/" className="dashboard__back">← Volver al portafolio</Link>
            </aside>

            <div className="dashboard__content">
                <header className="dashboard__header">
                    <h1>Bienvenido, Jhon</h1>
                    <p>Administra tu portafolio y revisa tu actividad.</p>
                </header>

                <div className="dashboard__cards">
                    <article className="dashboard__card">
                        <h3>Proyectos</h3>
                        <p className="dashboard__number">2</p>
                    </article>
                    <article className="dashboard__card">
                        <h3>Mensajes</h3>
                        <p className="dashboard__number">12</p>
                    </article>
                    <article className="dashboard__card">
                        <h3>Visitas</h3>
                        <p className="dashboard__number">1.2k</p>
                    </article>
                </div>
            </div>
        </section>
    )
}

export default Dashboard