import { Link, useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useContext } from "react";
import { UsersContext } from "../../context/UsersContext";
import styles from "./NavBar.module.css";
import Swal from "sweetalert2";

const NavBar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logoutUser } = useContext(UsersContext);

    const handleLogout = () => {
        logoutUser();
        Swal.fire({
            icon: "warning",
            title: "Sesión cerrada",
            text: "Tu sesión fue cerrada con éxito",
            timer: 2000,
            showConfirmButton: false
        });
        navigate('/');
    };

    return (
        <nav className={styles.nav}>
            <Link to={user ? "/misturnos" : "/"} className={styles.brand}>
                <span className={styles.brandIcon}>B</span>
                ByteFix
            </Link>

            <div className={styles.links}>
                {user ? (
                    <>
                        <Link to="/misturnos" className={`${styles.link} ${location.pathname === "/misturnos" ? styles.active : ""}`}>
                            Mis Turnos
                        </Link>
                        <Link to="/agendarturno" className={`${styles.link} ${location.pathname === "/agendarturno" ? styles.active : ""}`}>
                            Agendar Turno
                        </Link>
                        <button onClick={() => handleLogout()} className={`${styles.link} ${styles.btn}`}>
                            Cerrar Sesión
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/" className={`${styles.link} ${location.pathname === "/" ? styles.active : ""}`}>
                            Inicio
                        </Link>
                        <Link to="/login" className={`${styles.link} ${location.pathname === "/login" ? styles.active : ""}`}>
                            Iniciar Sesión
                        </Link>
                        <Link to="/register" className={`${styles.link} ${location.pathname === "/register" ? styles.active : ""}`}>
                            Registrarse
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default NavBar;
