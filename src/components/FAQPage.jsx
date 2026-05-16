import React, { useState } from 'react';
import './FAQPage.css';

const FAQPage = () => {
    const faqs = [
        {
            question: "¿Cuáles son los métodos de pago?",
            answer: "Aceptamos tarjetas de crédito y débito (Visa, MasterCard, American Express), PayPal y transferencias bancarias directas."
        },
        {
            question: "¿Hacen envíos internacionales?",
            answer: "Sí, realizamos envíos a todo el mundo. Los costos y tiempos de entrega varían según el destino."
        },
        {
            question: "¿Cuál es la política de devoluciones?",
            answer: "Tienes 30 días para devolver cualquier producto si no estás completamente satisfecho. El producto debe estar sin usar y en su empaque original."
        },
        {
            question: "¿Cuánto tarda en llegar mi pedido?",
            answer: "Los pedidos nacionales tardan 2-5 días hábiles. Los pedidos internacionales pueden tardar entre 7-15 días hábiles."
        },
        {
            question: "¿Cómo puedo rastrear mi pedido?",
            answer: "Una vez que tu pedido sea enviado, recibirás un correo electrónico con el número de seguimiento y un enlace para ver el estado en tiempo real."
        }
    ];

    return (
        <div className="faq-page">
            <div className="container">
                <div className="faq-header">
                    <h1>Preguntas Frecuentes</h1>
                    <p>Todo lo que necesitas saber sobre comprar en Biba</p>
                </div>

                <div className="faq-list">
                    {faqs.map((faq, index) => (
                        <div key={index} className="faq-item">
                            <h3>{faq.question}</h3>
                            <p>{faq.answer}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FAQPage;
