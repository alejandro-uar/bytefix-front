import axios from "axios";
import { createContext, useState } from "react";
import { API_URL } from "../config";

export const UsersContext = createContext({
    user: "",
    userAppointments: [],
    userLogin: async () => {},
    userRegister: async () => {},
    logoutUser: () => {},
    getUserAppointment: async () => {},
    cancelAppointment: async () => {},
    createAppointment: async () => {}
});

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(localStorage.getItem("userId") || "");
    const [userAppointments, setUserAppointments] = useState([]);

    const userLogin = async (userData) => {
        const response = await axios.post(`${API_URL}/users/login`, userData);
        localStorage.setItem("userId", response.data.user.id);
        setUser(response.data.user.id);
    };

    const userRegister = async (userData) => {
        await axios.post(`${API_URL}/users/register`, userData);
    };

    const logoutUser = () => {
        localStorage.clear();
        setUser("");
        setUserAppointments([]);
    };

    const getUserAppointment = async (userId) => {
        const response = await axios.get(`${API_URL}/users/${userId}`);
        setUserAppointments(response.data.appointments);
    };

    const cancelAppointment = async (appointmentId) => {
        await axios.put(`${API_URL}/appointments/cancel/${appointmentId}`);
        const appointmentUpdate = userAppointments.map((appointment) => {
            if (appointment.id === appointmentId) {
                return { ...appointment, status: "cancelled" };
            }
            return appointment;
        });
        setUserAppointments(appointmentUpdate);
    };

    const createAppointment = async (values) => {
        const appointmentData = {
            ...values,
            userId: user
        };
        await axios.post(`${API_URL}/appointments/schedule`, appointmentData);
    }
    

    const value = {
        user,
        userAppointments,
        userLogin,
        userRegister,
        logoutUser,
        getUserAppointment,
        cancelAppointment,
        createAppointment
    };

    return (
        <UsersContext.Provider value={value}>
            {children}
        </UsersContext.Provider>
    );
};
