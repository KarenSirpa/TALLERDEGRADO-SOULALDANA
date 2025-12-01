import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { login } from "../services/auth";
import loginImage from "../assets/logoSoulAldana.jpeg";
import { useEffect } from "react";



export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [loginSuccess, setLoginSuccess] = useState(false);

    const navigate = useNavigate();

    // Efecto para redirigir si ya hay un token
    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            navigate('/catalogo', { replace: true });
        }
    }, []);

    const iniciarSesion = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setMensaje("");
        
        try {
            await login({ email, password });
            setLoginSuccess(true);
            setMensaje('✅ Login correcto');
            
            // Esperamos un momento para mostrar el mensaje de éxito
            setTimeout(() => {
                navigate('/catalogo', { replace: true });
            }, 1000);
            
        } catch (error) {
            setLoginSuccess(false);
            setMensaje(`❌ ${error.message || 'Credenciales erróneas'}`);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            {/* Estilos personalizados */}
            <style>
                {`
          .divider:after,
          .divider:before {
            content: "";
            flex: 1;
            height: 1px;
            background: #eee;
          }
        `}
            </style>

            <div className="login-container vh-100 d-flex align-items-center justify-content-center" 
                 style={{
                     background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                     minHeight: '100vh'
                 }}>
                <div className="container">
                    <div className="row g-0 justify-content-center">
                        <div className="col-md-10 col-lg-8">
                            <div className="login-card bg-white rounded-4 shadow-lg overflow-hidden">
                                <div className="row g-0">
                                    {/* Lado izquierdo - Imagen */}
                                    <div className="col-md-5 d-flex align-items-center justify-content-center p-4" 
                                         style={{
                                             background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)'
                                         }}>
                                        <div className="text-center">
                                            <img src={loginImage} 
                                                 alt="Logo" 
                                                 className="img-fluid rounded-circle mb-3"
                                                 style={{
                                                     maxWidth: '150px',
                                                     border: '3px solid white'
                                                 }} />
                                            <h3 className="text-white mb-3">Soul Aldana</h3>
                                            <p className="text-white-50 mb-0">Sistema de Gestión de Modelos</p>
                                        </div>
                                    </div>

                                    {/* Lado derecho - Formulario */}
                                    <div className="col-md-7 p-5">
                                        <div className="login-form">
                                            <h2 className="mb-4 text-center fw-bold" style={{ color: '#333' }}>
                                                Iniciar Sesión
                                            </h2>

                                            <form onSubmit={iniciarSesion}>
                                                <div className="form-floating mb-4">
                                                    <input
                                                        type="email"
                                                        className="form-control"
                                                        id="emailInput"
                                                        placeholder="nombre@ejemplo.com"
                                                        value={email}
                                                        onChange={(e) => setEmail(e.target.value)}
                                                        required
                                                    />
                                                    <label htmlFor="emailInput">Correo electrónico</label>
                                                </div>

                                                <div className="form-floating mb-4">
                                                    <input
                                                        type="password"
                                                        className="form-control"
                                                        id="passwordInput"
                                                        placeholder="Contraseña"
                                                        value={password}
                                                        onChange={(e) => setPassword(e.target.value)}
                                                        required
                                                    />
                                                    <label htmlFor="passwordInput">Contraseña</label>
                                                </div>

                                                <div className="d-flex justify-content-between align-items-center mb-4">
                                                    <div className="form-check">
                                                        <input
                                                            type="checkbox"
                                                            className="form-check-input"
                                                            id="rememberMe"
                                                        />
                                                        <label className="form-check-label text-muted" htmlFor="rememberMe">
                                                            Recordarme
                                                        </label>
                                                    </div>
                                                    <a href="#!" className="text-primary text-decoration-none">
                                                        ¿Olvidaste tu contraseña?
                                                    </a>
                                                </div>

                                                <button
                                                    type="submit"
                                                    className="btn btn-primary w-100 py-3 mb-4 position-relative"
                                                    style={{
                                                        background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
                                                        border: 'none'
                                                    }}
                                                    disabled={isLoading}
                                                >
                                                    {isLoading ? (
                                                        <>
                                                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                                            Iniciando sesión...
                                                        </>
                                                    ) : (
                                                        'Iniciar Sesión'
                                                    )}
                                                </button>
                                            </form>

                                            {mensaje && (
                                                <div 
                                                    className={`alert ${loginSuccess ? 'alert-success' : 'alert-danger'} text-center`}
                                                    style={{
                                                        animation: 'fadeIn 0.5s',
                                                        transition: 'all 0.3s ease'
                                                    }}
                                                >
                                                    {mensaje}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
