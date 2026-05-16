import React, { useState } from 'react';
import { api } from '../api';
import './LoginModal.css';

const LoginModal = ({ isOpen, onClose, onLoginSuccess }) => {
    const [isRegistering, setIsRegistering] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const [role, setRole] = useState('buyer');

    if (!isOpen) return null;

    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            let data;
            if (isRegistering) {
                await api.auth.register(email, password, role);
                // Auto login after register
                data = await api.auth.login(email, password);
            } else {
                data = await api.auth.login(email, password);
            }

            // data.token should be present
            localStorage.setItem('biba_token', data.token);

            // Construct user object using data returned from API (which includes role)
            const user = {
                email: data.email || email,
                role: data.role || (isRegistering ? role : 'buyer'),
                name: email.split('@')[0],
                picture: `https://ui-avatars.com/api/?name=${email}&background=random`
            };

            onLoginSuccess(user);
            onClose();
        } catch (err) {
            console.error(err);
            setError(err.error || 'Ocurrió un error. Intenta de nuevo.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-modal-overlay" onClick={handleOverlayClick}>
            <div className="login-modal">
                <button className="login-modal-close" onClick={onClose}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>

                <div className="login-modal-header">
                    <h2>{isRegistering ? 'Crear Cuenta' : 'Iniciar Sesión'}</h2>
                    <p>{isRegistering ? 'Únete a Biba' : 'Bienvenido a Biba'}</p>
                </div>

                <div className="login-modal-body">
                    {/* Google Sign-In Button (Mock) */}
                    <button className="google-signin-btn" onClick={() => alert('Próximamente')}>
                        <svg className="google-icon" width="20" height="20" viewBox="0 0 24 24">
                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                        </svg>
                        Continuar con Google
                    </button>

                    <div className="login-divider">
                        <span>o</span>
                    </div>

                    <form className="login-form" onSubmit={handleSubmit}>
                        {error && <div className="error-message" style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}

                        {isRegistering && (
                            <div className="form-group role-selection">
                                <label>Quiero ser:</label>
                                <div className="role-options">
                                    <label>
                                        <input
                                            type="radio"
                                            value="buyer"
                                            checked={role === 'buyer'}
                                            onChange={(e) => setRole(e.target.value)}
                                        />
                                        Comprador
                                    </label>
                                    <label>
                                        <input
                                            type="radio"
                                            value="merchant"
                                            checked={role === 'merchant'}
                                            onChange={(e) => setRole(e.target.value)}
                                        />
                                        Comerciante
                                    </label>
                                </div>
                            </div>
                        )}

                        <div className="form-group">
                            <label htmlFor="email">Correo electrónico</label>
                            <input
                                type="email"
                                id="email"
                                placeholder="tu@email.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="password">Contraseña</label>
                            <input
                                type="password"
                                id="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button type="submit" className="login-btn" disabled={loading}>
                            {loading ? 'Cargando...' : (isRegistering ? 'Registrarse' : 'Iniciar Sesión')}
                        </button>
                    </form>

                    <div className="login-footer">
                        <p>
                            {isRegistering ? '¿Ya tienes cuenta? ' : '¿No tienes cuenta? '}
                            <a href="#" onClick={(e) => { e.preventDefault(); setIsRegistering(!isRegistering); setError(''); }}>
                                {isRegistering ? 'Inicia sesión' : 'Regístrate'}
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginModal;
