import calendarSvg from "../../assets/calendar.svg"
import styles from "./AppointmentNot.module.css"

const AppointmentNot = () => {
    return (
        <div className={styles.notInfo}>
            <div className={styles.containerSvg}>
                <img src={calendarSvg} alt="sin turnos" />
            </div>
            <p className={styles.message}>No tenés turnos agendados todavía</p>
        </div>
    )
}

export default AppointmentNot
