import { useContext, useState } from "react"
import { Link } from "react-router-dom"
import { validateFormRegister } from "../../helpers/valideteFormRegister"
import styles from "./Register.module.css"
import registerSvg from "../../assets/register.svg"
import Swal from "sweetalert2"
import { UsersContext } from "../../context/UsersContext"
import { useNavigate } from "react-router-dom"

const Register = () => {
    
    const { userRegister } = useContext(UsersContext)
    const navigate = useNavigate()
    
    const [form, setForm] = useState({
        name: "",
        email: "",
        birthdate: "",
        nDni: "",
        username: "",
        password: ""
    })

    const [error, setError] = useState({
        name: "",
        email: "",
        birthdate: "",
        nDni: "",
        username: "",
        password: ""
    })

    const handleInputChange = (e) => {
        const copyFormData = {
            ...form,
            [e.target.name]: e.target.value
        }

        const objErros = validateFormRegister(copyFormData)
        setForm(copyFormData)
        setError(objErros)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            await userRegister(form)
            Swal.fire({
                icon: "success",
                title: "Registro exitoso",
                text: "Ahora podés iniciar sesión",
                timer: 2500,
                showConfirmButton: false
            })
            navigate('/login')
        } catch (err) {
            const detail = err.response?.data?.details || ""
            if (detail.includes("email")) {
                Swal.fire({
                    icon: "error",
                    title: "Email en uso",
                    text: "Ya existe un usuario con ese email"
                })
            } else if (detail.includes("username")) {
                Swal.fire({
                    icon: "error",
                    title: "Usuario en uso",
                    text: "Ya existe un usuario con ese nombre de usuario"
                })
            } else if (detail.includes("nDni")) {
                Swal.fire({
                    icon: "error",
                    title: "DNI en uso",
                    text: "Ya existe un usuario con ese DNI"
                })
            } else {
                Swal.fire({
                    icon: "error",
                    title: "Error al registrarse",
                    text: "Intente nuevamente"
                })
            }
        }
    }

    return (
        <div className={styles.containerRegister}>
            <div className={styles.card}>
                <div className={styles.cardSvg}>
                    <img src={registerSvg} alt="registro" />
                </div>
                <div className={styles.cardForm}>
                    <h2 className={styles.formTitle}>Crear cuenta</h2>
                    <p className={styles.formSubtitle}>Completá tus datos para registrarte</p>
                    <form onSubmit={(e) => handleSubmit(e)}>
                        <div className={styles.formGrid}>
                            <div className={styles.field}>
                                <label className={styles.label}>Nombre</label>
                                <input
                                    className={`${styles.input} ${error.name ? styles.inputError : ""}`}
                                    type="text"
                                    name="name"
                                    placeholder="Tu nombre"
                                    onChange={(e) => handleInputChange(e)}
                                />
                                <span className={styles.errorText}>{error.name || ""}</span>
                            </div>
                            <div className={styles.field}>
                                <label className={styles.label}>Email</label>
                                <input
                                    className={`${styles.input} ${error.email ? styles.inputError : ""}`}
                                    type="email"
                                    name="email"
                                    placeholder="correo@ejemplo.com"
                                    onChange={(e) => handleInputChange(e)}
                                />
                                <span className={styles.errorText}>{error.email || ""}</span>
                            </div>
                            <div className={styles.field}>
                                <label className={styles.label}>Fecha de nacimiento</label>
                                <input
                                    className={`${styles.input} ${error.birthdate ? styles.inputError : ""}`}
                                    type="date"
                                    name="birthdate"
                                    onChange={(e) => handleInputChange(e)}
                                />
                                <span className={styles.errorText}>{error.birthdate || ""}</span>
                            </div>
                            <div className={styles.field}>
                                <label className={styles.label}>DNI</label>
                                <input
                                    className={`${styles.input} ${error.nDni ? styles.inputError : ""}`}
                                    type="text"
                                    name="nDni"
                                    placeholder="N° de documento"
                                    onChange={(e) => handleInputChange(e)}
                                />
                                <span className={styles.errorText}>{error.nDni || ""}</span>
                            </div>
                            <div className={styles.field}>
                                <label className={styles.label}>Usuario</label>
                                <input
                                    className={`${styles.input} ${error.username ? styles.inputError : ""}`}
                                    type="text"
                                    name="username"
                                    placeholder="Elegí un nombre de usuario"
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
                                    placeholder="Mínimo 4 caracteres"
                                    onChange={(e) => handleInputChange(e)}
                                />
                                <span className={styles.errorText}>{error.password || ""}</span>
                            </div>
                        </div>
                        <button
                            className={styles.submitBtn}
                            type="submit"
                            disabled={!!error.name || !!error.email || !!error.birthdate || !!error.nDni || !!error.username || !!error.password}
                        >
                            Crear cuenta
                        </button>
                    </form>
                    <p className={styles.footer}>
                        ¿Ya tenés cuenta? <Link to="/login">Iniciar sesión</Link>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Register
