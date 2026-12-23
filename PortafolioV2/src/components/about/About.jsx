import "./About.css"
import user from "../../assets/user.png"

    const About = () => {
    return (
        <section id="sobre-mi" className="about__container">
            <div className="about__image">
                <figure className="margen">
                    <img src={user} alt="Foto de perfil"/>
                </figure>
            </div>
            <div className="about__info">
                <span className="txt__enfasis">—    SOBRE MÍ</span>
                <h2>Apasionado por crear <span className="txt__enfasis">software escalable </span> y eficiente</h2>
                <p>
                    Hola, soy Jhon León. Desarrollador Full Stack con pasión 
                    por resolver problemas complejos a través del código y la
                    arquitectura limpia. Me especializo en construir aplicaciones 
                    web rápidas, seguras y de alto rendimiento.
                </p>
                <p>
                    Mi experiencia abarca tanto el desarrollo frontend como backend,
                    Me encanta colaborar en proyectos desafiantes, optimizar 
                    procesos en el backend y diseñar experiencias de usuario fluidas 
                    en el frontend. Siempre buscando aprender nuevas tecnologías y 
                    mejores prácticas de ingeniería.
                </p>
            </div>
        </section>
    )
}

export default About