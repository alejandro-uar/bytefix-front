import { useContext, useState } from "react"
import { Link } from "react-router-dom"
import { validateFormLogin } from "../../helpers/validateFormLogin"
import styles from "./Login.module.css"
import svgLogin from "../../assets/login.svg"
import { UsersContext } from "../../context/UsersContext"
import Swal from "sweetalert2"
import { useNavigate } from "react-router-dom"

const Login = () => {
    const navigate = useNavigate()
    const { userLogin } = useContext(UsersContext)
 
    const [login, setLogin] = useState({
        username: "",
        password: ""
    })

    const [error, setError] = useState({
        username: "",
        password: ""
    })

    const handleInputChange = (e) => {
        const copyLogin = {
            ...login,
            [e.target.name]: e.target.value
        }
        const objErrors = validateFormLogin(copyLogin)
        setLogin(copyLogin)
        setError(objErrors)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            await userLogin(login)
            Swal.fire({
                icon: "success",
                title: "Inicio de sesión exitoso",
                timer: 2000,
                showConfirmButton: false
            })
            navigate('/misturnos')
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Usuario o contraseña incorrectos",
                text: "Intente nuevamente!"
            })
        }
    }

    return (
        <div className={styles.containerForm}>
            <div className={styles.card}>
                <div className={styles.cardSvg}>
                    <img src={svgLogin} alt="login" />
                </div>
                <div className={styles.cardForm}>
                    <h2 className={styles.formTitle}>Iniciar Sesión</h2>
                    <p className={styles.formSubtitle}>Ingresá tus credenciales para acceder</p>
                    <form onSubmit={(e) => handleSubmit(e)}>
                        <div className={styles.field}>
                            <label className={styles.label}>Usuario</label>
                            <input
                                className={`${styles.input} ${error.username ? styles.inputError : ""}`}
                                type="text"
                                name="username"
                                placeholder="Tu nombre de usuario"
                                onChange={(e) => handleInputChange(e)}
                            />
                            <span className={styles.errorText}>{error.username || ""}</span>
                        </div>
                        <div className={styles.field}>
                            <label className={styles.label}>Contraseña</label>
                            <input
                                className={`${styles.input} ${error.password ? styles.inputError : ""}`}
                                type="password"
                                name="password"
                                placeholder="Tu contraseña"
                                onChange={(e) => handleInputChange(e)}
                            />
                            <span className={styles.errorText}>{error.password || ""}</span>
                        </div>
                        <button
                            className={styles.submitBtn}
                            type="submit"
                            disabled={!!error.username || !!error.password}
                        >
                            Iniciar Sesión
                        </button>
                    </form>
                    <p className={styles.footer}>
                        ¿No tenés cuenta? <Link to="/register">Registrate</Link>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Login
