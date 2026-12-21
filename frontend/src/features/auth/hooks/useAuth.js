import { useContext } from "react";
import { authContext } from "../AuthContext.js";
import { login, register, logout } from "../services/auth.api.js";


const useAuth = () => {
    const { user, setUser, loading, setLoading } = useContext(authContext);


    const handleLogin = async ({ email, password }) => {
        setLoading(true);
        try{
            const data = await login({ email, password });
            setUser(data?.user ?? null);
            return true;
        }catch(e){
            console.log(e);
            return false;
        }finally{
            setLoading(false);
        }

    }

    const handleRegister = async ({ username, email, password }) => {
        setLoading(true);
        try{
            const data = await register({ username, email, password });
            setUser(data?.user ?? null);
            return true;
        }catch(e){
            console.log(e);
            return false;
        }finally{
            setLoading(false);
        }
    }

    const handleLogout = async () => {
        setLoading(true);
        try{
            await logout();
        }catch(e){
            console.log(e);
        }finally{
        setUser(null);
        setLoading(false);
    }
}

    return { user, loading, handleLogin, handleRegister, handleLogout };
};

export {useAuth};