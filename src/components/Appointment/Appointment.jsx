import { useContext } from "react";
import styles from "./Appointment.module.css";
import { UsersContext } from "../../context/UsersContext";
import Swal from "sweetalert2";

const Appointment = ({ id, date, time, status }) => {
    const { cancelAppointment } = useContext(UsersContext);

    const handleCancel = async (id) => {
        try {
            await cancelAppointment(id);
            Swal.fire({
                icon: "warning",
                title: "Turno cancelado",
                text: "El turno fue cancelado con éxito",
                timer: 2000,
                showConfirmButton: false
            });
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "No se pudo cancelar el turno, intente nuevamente"
            });
        }
    };

    const formatDate = (dateStr) => {
        const d = new Date(dateStr + "T12:00:00");
        return d.toLocaleDateString("es-AR", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        });
    };

    return (
        <div className={styles.card}>
            <div className={styles.cardInfo}>
                <div className={styles.cardIcon}>
                    {status === "active" ? "🖥️" : "❌"}
                </div>
                <div className={styles.cardDetails}>
                    <span className={styles.cardId}>Turno #{id}</span>
                    <span className={styles.cardDate}>{formatDate(date)}</span>
                    <span className={styles.cardTime}>{time} hs</span>
                </div>
            </div>
            <div className={styles.cardActions}>
                <span className={`${styles.statusBadge} ${status === "active" ? styles.statusActive : styles.statusCancelled}`}>
                    <span className={styles.statusDot} />
                    {status === "active" ? "Activo" : "Cancelado"}
                </span>
                {status === "active" ? (
                    <button
                        className={styles.cancelBtn}
                        onClick={() => handleCancel(id)}
                    >
                        Cancelar
                    </button>
                ) : (
                    <span className={styles.cancelledLabel}>Cancelado</span>
                )}
            </div>
        </div>
    );
};

export default Appointment;
