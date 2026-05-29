import { useContext } from "react";
import { Link } from "react-router-dom";
import { UsersContext } from "../../context/UsersContext";
import styles from "./Home.module.css";
import svg from "../../assets/soporte.svg";

const Home = () => {
    const { user } = useContext(UsersContext);

    return (
        <main className={styles.containerHome}>
            <div className={styles.content}>
                <div className={styles.containerSvg}>
                    <img src={svg} alt="soporte" className={styles.image} />
                </div>
                <div className={styles.containerInfo}>
                    <span className={styles.badge}>
                        Servicio técnico profesional
                    </span>
                    <h1 className={styles.title}>
                        Soluciones <span className={styles.gradient}>ByteFix</span>
                    </h1>
                    <p className={styles.description}>
                        Somos expertos en reparación y ensamblaje de PC, brindando soluciones
                        eficientes y personalizadas para optimizar el rendimiento de tus equipos.
                        Con años de experiencia, te ofrecemos un servicio confiable y de alta calidad.
                    </p>
                    <div className={styles.actions}>
                        {user ? (
                            <Link to="/agendarturno" className={styles.btnPrimary}>
                                Agendar Turno
                            </Link>
                        ) : (
                            <Link to="/register" className={styles.btnPrimary}>
                                Comenzar ahora
                            </Link>
                        )}
                        {user && (
                            <Link to="/misturnos" className={styles.btnSecondary}>
                                Ver mis turnos
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
};

export default Home;
