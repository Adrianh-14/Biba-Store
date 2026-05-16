import React from 'react';
import './AboutPage.css';

const AboutPage = () => {
    return (
        <div className="about-page">
            <div className="container">
                <div className="about-header">
                    <h1>Acerca de Biba</h1>
                    <p className="subtitle">Llenando tu vida de color desde 2024</p>
                </div>

                <div className="about-content">
                    <div className="about-section">
                        <div className="about-text">
                            <h2>Nuestra Historia</h2>
                            <p>
                                Biba nació con la misión de ofrecer productos únicos que combinan estilo,
                                funcionalidad y alegría. Empezamos como una pequeña tienda de bolsas artesanales
                                y hemos crecido para ofrecer una amplia gama de productos para ti y tu hogar.
                            </p>
                            <p>
                                Creemos que cada objeto que usas en tu día a día debe traerte felicidad.
                                Por eso seleccionamos cuidadosamente cada artículo de nuestra colección,
                                asegurándonos de que cumpla con nuestros estándares de calidad y diseño.
                            </p>
                        </div>
                        <div className="about-image">
                            <img src="/images/bag-pink.png" alt="Historia de Biba" />
                        </div>
                    </div>

                    <div className="about-section reverse">
                        <div className="about-text">
                            <h2>Nuestros Valores</h2>
                            <ul className="values-list">
                                <li>
                                    <strong>Calidad:</strong> Productos duraderos y bien hechos.
                                </li>
                                <li>
                                    <strong>Diseño:</strong> Estética moderna y funcional.
                                </li>
                                <li>
                                    <strong>Sostenibilidad:</strong> Compromiso con el medio ambiente.
                                </li>
                                <li>
                                    <strong>Atención:</strong> Servicio al cliente excepcional.
                                </li>
                            </ul>
                        </div>
                        <div className="about-image">
                            <img src="/images/bag-group.png" alt="Valores Biba" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;
