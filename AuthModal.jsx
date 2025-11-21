const AuthModal = () => {
    const { login } = useAuth();
    const [currentStep, setCurrentStep] = React.useState(1);
    const [userChoice, setUserChoice] = React.useState('');
    const [visitReason, setVisitReason] = React.useState('');
    const [error, setError] = React.useState('');

    const handleChoice = (choice) => {
        setUserChoice(choice);
        setCurrentStep(2);
    };

    const handleSubmit = () => {
        if (!visitReason.trim()) {
            setError('Пожалуйста, напишите причину вашего визита!');
            return;
        }

        const userData = {
            choice: userChoice,
            reason: visitReason,
            loginDate: new Date().toISOString()
        };

        login(userData);
    };

    const handleClose = () => {
        window.location.href = 'https://google.com';
    };

    return React.createElement(
        'div',
        { className: 'auth-modal-overlay' },
        React.createElement(
            'div',
            { className: 'auth-modal' },
            React.createElement(
                'div',
                { className: 'ninja-icon' },
                React.createElement('i', { className: 'fas fa-user-ninja' })
            ),
            
            React.createElement(
                'h1',
                { className: 'auth-title' },
                'NINJAGO FAN ZONE'
            ),
            React.createElement(
                'p',
                { className: 'auth-subtitle' },
                'Территория настоящих поклонников ниндзя!'
            ),

            currentStep === 1 && React.createElement(
                'div',
                { className: 'question-section' },
                React.createElement(
                    'div',
                    { className: 'question' },
                    'Ты любишь Лего Ниндзяго?'
                ),
                React.createElement(
                    'div',
                    { className: 'buttons-container' },
                    React.createElement(
                        'button',
                        {
                            className: 'auth-btn btn-yes',
                            onClick: () => handleChoice('yes')
                        },
                        React.createElement('i', { className: 'fas fa-check' }),
                        'Да, обожаю!'
                    ),
                    React.createElement(
                        'button',
                        {
                            className: 'auth-btn btn-no',
                            onClick: () => handleChoice('no')
                        },
                        React.createElement('i', { className: 'fas fa-times' }),
                        'Нет, не очень'
                    )
                )
            ),

            currentStep === 2 && React.createElement(
                'div',
                { className: 'reason-section' },
                React.createElement(
                    'div',
                    { className: 'question' },
                    userChoice === 'yes' 
                        ? 'Расскажи, что тебе нравится в Ниндзяго?' 
                        : 'Зачем ты сюда зашел?'
                ),
                React.createElement('textarea', {
                    className: 'reason-input',
                    placeholder: userChoice === 'yes' 
                        ? 'Поделись своими впечатлениями о сериале...' 
                        : 'Напиши причину твоего визита...',
                    value: visitReason,
                    onChange: (e) => {
                        setVisitReason(e.target.value);
                        setError('');
                    },
                    rows: 4
                }),
                error && React.createElement(
                    'div',
                    { className: 'error-message' },
                    error
                ),
                React.createElement(
                    'div',
                    { className: 'modal-buttons' },
                    React.createElement(
                        'button',
                        {
                            className: 'auth-btn btn-back',
                            onClick: () => setCurrentStep(1)
                        },
                        React.createElement('i', { className: 'fas fa-arrow-left' }),
                        'Назад'
                    ),
                    React.createElement(
                        'button',
                        {
                            className: 'auth-btn btn-submit',
                            onClick: handleSubmit
                        },
                        React.createElement('i', { className: 'fas fa-paper-plane' }),
                        'Войти'
                    )
                )
            ),

            React.createElement(
                'button',
                {
                    className: 'close-btn',
                    onClick: handleClose
                },
                React.createElement('i', { className: 'fas fa-times' })
            )
        )
    );
};