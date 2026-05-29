import { useState, useEffect, useContext } from "react"
import Appointment from "../../components/Appointment/Appointment"
import AppointmentNot from "../../components/AppointmentNot/AppointmentNot"
import styles from "./MisTurnos.module.css"
import { UsersContext } from "../../context/UsersContext"

const MisTurnos = () => {
    const { getUserAppointment, user, userAppointments } = useContext(UsersContext);

    useEffect(() => {
        if (user) {
            getUserAppointment(user)
        }
    }, [user])

    return (
        <div className={styles.containerAppoint}>
            <div className={styles.header}>
                <h1 className={styles.title}>Mis Turnos</h1>
                <p className={styles.subtitle}>
                    {userAppointments.length > 0
                        ? `Tenés ${userAppointments.length} turno${userAppointments.length !== 1 ? "s" : ""} registrado${userAppointments.length !== 1 ? "s" : ""}`
                        : "Aún no agendaste ningún turno"}
                </p>
            </div>
            <div className={styles.containerCards}>
                {userAppointments.length > 0 ? (
                    userAppointments.map((elem) =>
                        <Appointment
                            key={elem.id}
                            id={elem.id}
                            date={elem.date}
                            time={elem.time}
                            status={elem.status}
                        />
                    )
                ) : (
                    <AppointmentNot />
                )}
            </div>
        </div>
    )
}

export default MisTurnos
