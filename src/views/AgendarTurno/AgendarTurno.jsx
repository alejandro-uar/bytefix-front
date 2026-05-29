import { useContext, useState } from "react"
import { vFormData } from "../../helpers/validateFormDate"
import { UsersContext } from "../../context/UsersContext"
import styles from "./AgendarTurno.module.css"

import Swal from "sweetalert2"

const AgendarTurno = () => {
    const { createAppointment } = useContext(UsersContext);

    const [form, setForm] = useState({
        date: "",
        time: ""
    });

    const [error, setError] = useState({
        date: "La fecha es requerida",
        time: "La hora es requerida"
    });

    const handleInputChange = (e) => {
        const copyForm = {
            ...form,
            [e.target.name]: e.target.value
        };
        const objErrors = vFormData(copyForm);
        setForm(copyForm);
        setError(objErrors);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createAppointment(form);
            Swal.fire({
                icon: "success",
                title: "Turno agendado",
                text: "Tu turno fue registrado exitosamente",
                timer: 2500,
                showConfirmButton: false
            });
            setForm({
                date: "",
                time: ""
            });
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Error al agendar",
                text: error?.response?.data?.details || "Error en el servidor"
            });
        }
    };

    return (
        <div className={styles.containerForm}>
            <div className={styles.card}>
                <h2 className={styles.formTitle}>Agendar Turno</h2>
                <p className={styles.formSubtitle}>Seleccioná la fecha y hora deseada</p>
                <form onSubmit={(e) => handleSubmit(e)}>
                    <div className={styles.field}>
                        <label className={styles.label}>Fecha</label>
                        <input
                            className={`${styles.input} ${error.date ? styles.inputError : ""}`}
                            type="date"
                            id="date"
                            name="date"
                            min={new Date().toISOString().split("T")[0]}
                            value={form.date}
                            onChange={(e) => handleInputChange(e)}
                        />
                        {error.date && <span className={styles.errorText}>{error.date}</span>}
                    </div>

                    <div className={styles.field}>
                        <label className={styles.label}>Hora</label>
                        <input
                            className={`${styles.input} ${error.time ? styles.inputError : ""}`}
                            type="time"
                            id="time"
                            name="time"
                            value={form.time}
                            onChange={(e) => handleInputChange(e)}
                        />
                        {error.time && <span className={styles.errorText}>{error.time}</span>}
                    </div>

                    <button
                        className={styles.submitBtn}
                        type="submit"
                        disabled={!!error.date || !!error.time}
                    >
                        Agendar Turno
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AgendarTurno;
