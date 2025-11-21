const AuthProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = React.useState(false);
    const [user, setUser] = React.useState(null);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const authStatus = localStorage.getItem('ninjagoAuthenticated');
        const userData = localStorage.getItem('ninjagoUserData');
        
        if (authStatus === 'true' && userData) {
            setIsAuthenticated(true);
            setUser(JSON.parse(userData));
        }
        setLoading(false);
    }, []);

    const login = (userData) => {
        localStorage.setItem('ninjagoAuthenticated', 'true');
        localStorage.setItem('ninjagoUserData', JSON.stringify(userData));
        setIsAuthenticated(true);
        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem('ninjagoAuthenticated');
        localStorage.removeItem('ninjagoUserData');
        localStorage.removeItem('ninjagoUserChoice');
        localStorage.removeItem('ninjagoVisitReason');
        setIsAuthenticated(false);
        setUser(null);
    };

    const value = {
        isAuthenticated,
        user,
        login,
        logout,
        loading
    };

    return React.createElement(
        AuthContext.Provider,
        { value: value },
        children
    );
};