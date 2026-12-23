import "./Main.css"

const Main = () => {
    return (
        <main id="inicio">
            <div className="main__title">
                <p className="info">Hola 👋,soy</p>
                <h1> JHON <span className="main__info">LEÓN</span></h1>
                <h2>Full Stack <span className="main__info">Developer</span></h2>
                <p>Creando soluciones robustas, interfaces intuitivas y arquitecturas escalables para aplicaciones web modernas.</p>
                <div className="main__buttons">
                    <a href="#" className="btn1">Contáctame</a>
                </div>
                <div className="main__buttons">
                    <a href="#" className="btn2">Ver Proyectos</a>
                </div>
            </div>
        </main>
    )
}

export default Main