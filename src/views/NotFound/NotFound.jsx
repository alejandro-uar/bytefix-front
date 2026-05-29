import { Link } from "react-router-dom"
import styles from "./NotFound.module.css"

const NotFound = () => {
    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <h1 className={styles.code}>404</h1>
                <h2 className={styles.title}>Página no encontrada</h2>
                <p className={styles.text}>
                    La página que estás buscando no existe o fue movida.
                </p>
                <Link to="/" className={styles.btn}>
                    Volver al inicio
                </Link>
            </div>
        </div>
    )
}

export default NotFound
