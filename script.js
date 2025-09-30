document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const loginScreen = document.getElementById('loginScreen');
    const landingPage = document.getElementById('landingPage');
    const logoutButton = document.getElementById('logoutButton');
   
   
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn === 'true') {
        showLandingPage();
    }
    
    // Processar o formulário de login
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        // Simular um processo de login (validação básica)
        if (email && password) {
            // Adicionar efeito de loading
            const loginBtn = document.querySelector('.login-btn');
            loginBtn.classList.add('loading');
            loginBtn.textContent = 'Entrando...';
            
            // Simular tempo de verificação
            setTimeout(() => {
                // Salvar estado de login (em um caso real, seria um token JWT)
                localStorage.setItem('isLoggedIn', 'true');
                
                // Mostrar a landing page
                showLandingPage();
                
                // Restaurar botão de login
                loginBtn.classList.remove('loading');
                loginBtn.textContent = 'Entrar';
            }, 1500);
        } else {
            alert('Por favor, preencha todos os campos.');
        }
    });
    
    // Botão de logout
    logoutButton.addEventListener('click', function(e) {
        e.preventDefault();
        localStorage.removeItem('isLoggedIn');
        showLoginScreen();
    });
    
    function showLandingPage() {
        loginScreen.style.display = 'none';
        landingPage.style.display = 'block';
        document.body.style.overflow = 'auto';
    }
    
    function showLoginScreen() {
        loginScreen.style.display = 'flex';
        landingPage.style.display = 'none';
        document.body.style.overflow = 'hidden';
        
        // Limpar formulário
        loginForm.reset();
    }
   
});