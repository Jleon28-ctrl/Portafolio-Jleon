import "./Login.css"

const Login = () => {

    const handleSubmit = (e) => {
        e.preventDefault()
    }

    return (
        <section id="login" className="login__section">
            <div className="login-card">
                <div className="avatar">
                    <i className="fa-solid fa-user"></i>
                </div>

                <form onSubmit={handleSubmit}>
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
                            autoComplete="current-password"
                            required
                        />
                    </div>

                    <div className="options">
                        <label>
                            <input type="checkbox" defaultChecked /> Remember me
                        </label>
                        <a href="#">Forgot Password?</a>
                    </div>

                    <button type="submit" className="login-btn">LOGIN</button>
                </form>
            </div>
        </section>
    )
}

export default Login