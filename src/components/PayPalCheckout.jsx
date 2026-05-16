import React, { useState, useEffect } from "react";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import { api } from "../api";

// Helper to load wrapper only once
const PayPalCheckout = ({ cartItems, onClose }) => {
    const [merchantGroups, setMerchantGroups] = useState({});
    const [loading, setLoading] = useState(true);
    const [paidMerchants, setPaidMerchants] = useState({}); // { merchantId: true }

    useEffect(() => {
        const groupItems = async () => {
            setLoading(true);
            const groups = {};

            // Group by merchant_id
            for (const item of cartItems) {
                const merchantId = item.merchant_id || 'platform'; // 'platform' for items without merchant (legacy)
                if (!groups[merchantId]) {
                    groups[merchantId] = {
                        merchantId,
                        items: [],
                        total: 0,
                        vendorName: item.vendor || 'Biba Store',
                        paypalEmail: null // To be fetched
                    };
                }
                groups[merchantId].items.push(item);
                groups[merchantId].total += item.price * item.quantity;
            }

            // Fetch PayPal emails for each merchant
            for (const merchantId of Object.keys(groups)) {
                if (merchantId !== 'platform') {
                    try {
                        const user = await api.auth.getUser(merchantId);
                        if (user && user.paypal_email) {
                            groups[merchantId].paypalEmail = user.paypal_email;
                        } else {
                            console.warn(`No PayPal email found for merchant ${merchantId}`);
                            // Fallback? Block?
                        }
                    } catch (e) {
                        console.error(`Failed to fetch merchant ${merchantId}`, e);
                    }
                } else {
                    // Platform email (dummy for now)
                    groups[merchantId].paypalEmail = 'sb-47x2733924771@business.example.com';
                }
            }

            setMerchantGroups(groups);
            setLoading(false);
        };

        groupItems();
    }, [cartItems]);

    const handlePaymentSuccess = async (details, merchantGroup) => {
        console.log("Payment successful", details);

        // 1. Create Order in Backend
        try {
            await api.orders.create({
                buyer_id: 1, // Placeholder, usually comes from auth context
                buyer_email: details.payer.email_address,
                items: merchantGroup.items,
                total_amount: merchantGroup.total,
                currency: "USD" // PayPal usually works in USD? Or convert to DOP if supported.
            });

            // 2. Mark as paid locally
            setPaidMerchants(prev => ({ ...prev, [merchantGroup.merchantId]: true }));
            alert(`Pago realizado a ${merchantGroup.vendorName}!`);

            // Check if all paid
            // logic to close modal if all paid?
        } catch (e) {
            console.error("Failed to record order", e);
            alert("Pago procesado pero hubo un error registrando la orden.");
        }
    };

    const allPaid = Object.keys(merchantGroups).length > 0 &&
        Object.keys(merchantGroups).every(id => paidMerchants[id]);

    if (loading) return <div>Cargando opciones de pago...</div>;

    if (allPaid) {
        return (
            <div className="checkout-success">
                <h3>¡Todo pagado! 🎉</h3>
                <p>Todas tus compras han sido procesadas correctamente.</p>
                <button className="btn-close-checkout" onClick={onClose}>Cerrar</button>
            </div>
        );
    }

    return (
        <PayPalScriptProvider options={{ "client-id": "test", currency: "USD" }}>
            <div className="paypal-checkout-container">
                <h3>Finalizar Compra</h3>
                <p className="checkout-info">
                    Debido a que estás comprando a diferentes vendedores, debes realizar el pago por separado para cada uno.
                </p>

                {Object.values(merchantGroups).map(group => (
                    <div key={group.merchantId} className="merchant-payment-section">
                        {!paidMerchants[group.merchantId] ? (
                            <>
                                <div className="merchant-header">
                                    <h4>Pagar a: {group.vendorName}</h4>
                                    <span className="merchant-total">Total: RD${group.total.toFixed(2)}</span>
                                </div>
                                {group.paypalEmail ? (
                                    <PayPalButtons
                                        style={{ layout: "horizontal" }}
                                        createOrder={(data, actions) => {
                                            return actions.order.create({
                                                purchase_units: [
                                                    {
                                                        amount: {
                                                            value: (group.total / 60).toFixed(2), // Rough conversion to USD for test? Or use DOP if enabled.
                                                            // Using dummy USD conversion (div by 60) for testing sandbox
                                                        },
                                                        payee: {
                                                            email_address: group.paypalEmail
                                                        },
                                                        description: `Compra en Biba Store - ${group.vendorName}`
                                                    }
                                                ]
                                            });
                                        }}
                                        onApprove={(data, actions) => {
                                            return actions.order.capture().then((details) => {
                                                handlePaymentSuccess(details, group);
                                            });
                                        }}
                                    />
                                ) : (
                                    <div className="error-alert">
                                        Este vendedor no tiene configurado PayPal. Contacta soporte.
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="merchant-paid">
                                ✅ Pagado a {group.vendorName}
                            </div>
                        )}
                    </div>
                ))}

                <button className="btn-cancel-checkout" onClick={onClose}>Cancelar / Volver</button>
            </div>
        </PayPalScriptProvider>
    );
};

export default PayPalCheckout;
