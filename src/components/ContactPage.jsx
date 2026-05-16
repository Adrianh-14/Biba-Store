import React from 'react';
import './ContactPage.css';

const ContactPage = () => {
    return (
        <div className="contact-page">
            <div className="container">
                <div className="contact-layout">
                    <div className="contact-info">
                        <h1>Contáctanos</h1>
                        <p className="subtitle">Estamos aquí para ayudarte. ¡Envíanos un mensaje!</p>

                        <div className="info-items">
                            <div className="info-item">
                                <div className="icon">📍</div>
                                <div>
                                    <h3>Dirección</h3>
                                    <p>Av. Principal 123, Ciudad Moda, CP 1000</p>
                                </div>
                            </div>
                            <div className="info-item">
                                <div className="icon">📧</div>
                                <div>
                                    <h3>Email</h3>
                                    <p>hola@biba-store.com</p>
                                </div>
                            </div>
                            <div className="info-item">
                                <div className="icon">📱</div>
                                <div>
                                    <h3>Teléfono</h3>
                                    <p>+52 555 123 4567</p>
                                </div>
                            </div>
                        </div>

                        <div className="social-links">
                            <h3>Síguenos</h3>
                            <div className="social-display">
                                <a href="#" className="social-btn">Instagram</a>
                                <a href="#" className="social-btn">Facebook</a>
                                <a href="#" className="social-btn">Pinterest</a>
                            </div>
                        </div>
                    </div>

                    <div className="contact-form-container">
                        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                            <div className="form-group">
                                <label htmlFor="name">Nombre Completo</label>
                                <input type="text" id="name" placeholder="Tu nombre" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="email">Email</label>
                                <input type="email" id="email" placeholder="tu@email.com" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="subject">Asunto</label>
                                <select id="subject">
                                    <option>Información general</option>
                                    <option>Estado de mi pedido</option>
                                    <option>Devoluciones</option>
                                    <option>Mayoreo</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label htmlFor="message">Mensaje</label>
                                <textarea id="message" rows="5" placeholder="¿En qué podemos ayudarte?"></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary full-width">
                                Enviar Mensaje
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
