import "./Project.css"
import project1 from "../../assets/project1.gif"
import project2 from "../../assets/project2.gif"

const Project = () => {
    return (
        <section id="proyectos" className="project__container">
            <div className="project__title">
                <h2>PROYECTOS <span className="enfasis">DESTACADOS</span></h2>
                <p>Una selección de mis últimos desarrollos, aplicaciones web y arquitecturas de backend.</p>
            </div>
            <div className="projects__grid">
                <article className="project__card">
                    <figure className="project__img">
                        <img src={project1} alt="Proyecto Eco Track" />
                    </figure>
                    <h2>Eco Track</h2>
                    <br/>
                    <p>
                        Plataforma para el monitoreo de huella 
                        de carbono, optimización de recursos y 
                        tracking de sostenibilidad en tiempo real.
                    </p>
                    <div className="project__buttons">
                        <a href="#">Repositorio</a>
                        <a href="#">Demo</a>
                    </div>
                </article>

                <article className="project__card">
                    <figure className="project__img">
                        <img src={project2} alt="Portafolio Web" />
                    </figure>
                    <h2>Portafolio</h2>
                    <br/>
                    <p>
                        Plataforma web interactiva para visualizar 
                        habilidades, métricas y proyectos full-stack.
                    </p>
                    <div className="project__buttons">
                        <a href="#">Repositorio</a>
                        <a href="#">Demo</a>
                    </div>
                </article>
            </div>
        </section>
    )
}

export default Project