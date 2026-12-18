import { createContext, useContext } from "react";

// Data user sementara, selama login belum dipasang
const userContoh = { name: "Frengki Iskandar", role: "konselor" };

export const AuthContext = createContext(userContoh);
export const useAuth = () => useContext(AuthContext);
