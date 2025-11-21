// AppContent Component
const AppContent = () => {
    const { isAuthenticated, loading } = useAuth();

    React.useEffect(() => {
        if (!loading) {
            const loader = document.getElementById('loader');
            if (loader) {
                setTimeout(() => {
                    loader.style.display = 'none';
                }, 300);
            }
        }
    }, [loading]);

    if (loading) {
        return React.createElement(
            'div',
            { className: 'loading-screen' },
            React.createElement(
                'div',
                { className: 'ninja-loader' },
                React.createElement(
                    'div',
                    { className: 'loader-text' },
                    'Загрузка энергии молнии...'
                )
            )
        );
    }

    return React.createElement(
        React.Fragment,
        null,
        !isAuthenticated && React.createElement(AuthModal),
        React.createElement(MainContent)
    );
};

// App Component
const App = () => {
    return React.createElement(
        AuthProvider,
        null,
        React.createElement(AppContent)
    );
};

// Инициализация React
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(App));