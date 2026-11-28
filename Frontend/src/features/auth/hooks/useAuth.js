import { register, login, getMe, logout } from "../services/auth.api";
import { AuthContext } from "../auth.context";
import { useCallback, useContext, useEffect } from "react";

export const useAuth = () => {
    const context = useContext(AuthContext)
    const {user, setUser, loading, setLoading} = context

    async function handleRegister({username, email, password}) {
        setLoading(true)
        try {
            const data = await register({username, email, password})
            setUser(data.user)
        } finally {
            setLoading(false)
        }
    }

    async function handleLogin({username, email, password}) {
        setLoading(true)
        try {
            const data = await login({username, email, password})
            setUser(data.user)
        } finally {
            setLoading(false)
        }
    }

    const handleGetMe = useCallback(async () => {
        setLoading(true)
        try {
            const data = await getMe()
            setUser(data.user)
            return data.user
        } catch (error) {
            if (error.response?.status === 401) {
                setUser(null)
                return null
            }

            throw error
        } finally {
            setLoading(false)
        }
    }, [setLoading, setUser])

    async function handleLogout() {
        setLoading(true)
        try {
            const data = await logout()
            setUser(data.user ?? null)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        handleGetMe().catch((error) => {
            console.error("Unable to restore the authentication session:", error)
        })
    }, [handleGetMe])

    return {
        user,
        setUser,
        loading,
        setLoading,
        handleRegister,
        handleLogin,
        handleGetMe,
        handleLogout
    }
}