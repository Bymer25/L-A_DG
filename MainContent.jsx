const MainContent = () => {
    const { user, logout } = useAuth();

    const handleLogout = (e) => {
        e.preventDefault();
        if (confirm('Точно хочешь выйти из зоны ниндзя?')) {
            logout();
        }
    };

    const openWindow = () => {
        window.open(
            "https://evenserial.ru/lego_ninjago_masters_of_spinjitzu-3029.html", 
            "blank", 
            "width=800,height=600"
        );
    };

    React.useEffect(() => {
        // Скрыть лоадер после загрузки
        const loader = document.getElementById('loader');
        if (loader) {
            setTimeout(() => {
                loader.style.display = 'none';
            }, 300);
        }

        // Анимация статистики
        setTimeout(() => {
            document.querySelectorAll('.stat-fill').forEach(bar => {
                const value = bar.getAttribute('data-value');
                bar.style.width = value + '%';
            });
        }, 500);
    }, []);

    return React.createElement(
        'div',
        { className: 'main-content authenticated' },
        
        // Loading Screen
        React.createElement(
            'div',
            { className: 'loader', id: 'loader' },
            React.createElement(
                'div',
                { className: 'ninja-loader' },
                React.createElement(
                    'div',
                    { className: 'loader-text' },
                    'Загрузка энергии молнии...'
                )
            )
        ),

        // Navigation
        React.createElement(
            'nav',
            { className: 'topnav' },
            React.createElement(
                'div',
                { className: 'nav-container' },
                React.createElement(
                    'a',
                    { 
                        href: 'index.html', 
                        className: 'nav-link active' 
                    },
                    React.createElement('i', { className: 'fas fa-bolt' }),
                    React.createElement('span', null, 'ГЛАВНАЯ')
                ),
                // ... остальная навигация
            )
        ),

        // Video Background
        React.createElement('video', {
            autoPlay: true,
            loop: true,
            muted: true,
            className: 'bgvideo',
            id: 'bgvideo'
        }, React.createElement('source', { src: 'n3hb7.mp4', type: 'video/mp4' })),

        // Hero Section
        React.createElement(
            'section',
            { className: 'hero-section' },
            // ... содержимое hero section
        ),

        // Gallery Section
        React.createElement(
            'section',
            { className: 'gallery-section', id: 'gallery' },
            // ... содержимое gallery section
        ),

        // Character Info Section
        React.createElement(
            'section',
            { className: 'character-section', id: 'character' },
            // ... содержимое character section
        ),

        // Quotes Section
        React.createElement(
            'section',
            { className: 'quotes-section' },
            // ... содержимое quotes section
        ),

        // Footer
        React.createElement(
            'footer',
            { className: 'footer' },
            // ... содержимое footer
        )
    );
};