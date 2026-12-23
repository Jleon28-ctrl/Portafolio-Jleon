import "./Register.css"

const Register = () => {

    const handleSubmit = (e) => {
        e.preventDefault()
    }

    return (
        <section id="register" className="register__section">
            <div className="register-card">
                <div className="avatar">
                    <i className="fa-solid fa-user-plus"></i>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="input-box">
                        <i className="fa-solid fa-user"></i>
                        <input
                            type="text"
                            placeholder="Full Name"
                            autoComplete="name"
                            required
                        />
                    </div>

                    <div className="input-box">
                        <i className="fa-solid fa-envelope"></i>
                        <input
                            type="email"
                            placeholder="Email ID"
                            autoComplete="email"
                            required
                        />
                    </div>

                    <div className="input-box">
                        <i className="fa-solid fa-lock"></i>
                        <input
                            type="password"
                            placeholder="Password"
                            autoComplete="new-password"
                            required
                        />
                    </div>

                    <div className="input-box">
                        <i className="fa-solid fa-lock"></i>
                        <input
                            type="password"
                            placeholder="Confirm Password"
                            autoComplete="new-password"
                            required
                        />
                    </div>

                    <button type="submit" className="register-btn">REGISTER</button>
                </form>
            </div>
        </section>
    )
}

export default Register