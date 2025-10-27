import { useState } from "react";

export default function PaymentGatewayModal({ phase, onClose, onSuccess, onFailure }) {
    const [paymentStatus, setPaymentStatus] = useState(null); // 'processing', 'success', 'failure'
    const [cardNumber, setCardNumber] = useState('');
    const [selectedMethod, setSelectedMethod] = useState('card');

    const handleSimulatedPay = (e) => {
        e.preventDefault();
        setPaymentStatus('processing');

        setTimeout(() => {
            if (cardNumber.endsWith('4242') || selectedMethod === 'upi' || selectedMethod === 'netbanking') {
                setPaymentStatus('success');
                setTimeout(() => onSuccess(phase.id, phase.title), 500);
            } else {
                setPaymentStatus('failure');
                setTimeout(() => onFailure(phase.title), 500);
            }
        }, 1500);
    };

    const paymentMethods = [
        { id: 'card', name: 'Credit/Debit Card', icon: '💳' },
        { id: 'upi', name: 'UPI (Google Pay, PhonePe)', icon: '📱' },
        { id: 'netbanking', name: 'Net Banking', icon: '🏦' },
    ];

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-2xl shadow-2xl w-[90%] max-w-lg relative">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-red-600 text-xl">✖</button>
                <h2 className="text-2xl font-bold text-purple-700 mb-2">Checkout: {phase.title}</h2>
                <p className="text-lg font-semibold text-pink-600 mb-6">Total Amount: {phase.charges}</p>

                {/* Status Display */}
                {paymentStatus === 'processing' && (
                    <div className="text-center py-10">
                        <div className="loader ease-linear rounded-full border-8 border-t-8 border-gray-200 h-12 w-12 mb-4 mx-auto border-purple-500 animate-spin"></div>
                        <p className="text-purple-600 font-medium">Processing secure payment...</p>
                        <style>{`
                            .loader {
                                animation: spin 1.5s linear infinite;
                                border-top-color: #a78bfa; 
                            }
                            @keyframes spin {
                                0% { transform: rotate(0deg); }
                                100% { transform: rotate(360deg); }
                            }
                        `}</style>
                    </div>
                )}

                {(paymentStatus === 'success' || paymentStatus === 'failure') && (
                    <div className={`text-center py-10 rounded-lg ${paymentStatus === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                        {paymentStatus === 'success' ? (
                            <>
                                <p className="text-3xl mb-4">✅</p>
                                <p className="font-bold text-lg">Payment Successful!</p>
                                <p className="text-sm">Redirecting you to the course...</p>
                            </>
                        ) : (
                            <>
                                <p className="text-3xl mb-4">❌</p>
                                <p className="font-bold text-lg">Payment Failed</p>
                                <p className="text-sm">Please try again. (Hint: Use card ending in '4242' for success)</p>
                                <button onClick={() => setPaymentStatus(null)} className="mt-4 px-4 py-2 text-white bg-red-500 rounded-lg hover:bg-red-600">
                                    Try Again
                                </button>
                            </>
                        )}
                    </div>
                )}

                {/* Payment Form */}
                {paymentStatus === null && (
                    <form onSubmit={handleSimulatedPay} className="space-y-4">
                        <div className="flex justify-around bg-gray-100 p-2 rounded-lg">
                            {paymentMethods.map(method => (
                                <button
                                    key={method.id}
                                    type="button"
                                    onClick={() => { setSelectedMethod(method.id); setCardNumber(''); }}
                                    className={`px-3 py-2 rounded-lg text-sm font-medium transition ${selectedMethod === method.id ? 'bg-white text-purple-700 shadow' : 'text-gray-600 hover:bg-gray-200'
                                        }`}
                                >
                                    {method.icon} {method.name}
                                </button>
                            ))}
                        </div>

                        {selectedMethod === 'card' && (
                            <>
                                <div>
                                    <label className="block text-gray-700 font-medium mb-1">Card Number</label>
                                    <input
                                        type="text"
                                        value={cardNumber}
                                        onChange={(e) => setCardNumber(e.target.value)}
                                        placeholder="XXXX XXXX XXXX 4242 (Success Hint)"
                                        required
                                        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-400"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-gray-700 font-medium mb-1">Expiry (MM/YY)</label>
                                        <input type="text" placeholder="01/26" required className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-400" />
                                    </div>
                                    <div>
                                        <label className="block text-gray-700 font-medium mb-1">CVV</label>
                                        <input type="text" placeholder="123" required className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-400" />
                                    </div>
                                </div>
                            </>
                        )}

                        {(selectedMethod === 'upi' || selectedMethod === 'netbanking') && (
                            <div className="bg-yellow-50 p-4 rounded-lg text-yellow-800">
                                <p className="font-semibold">Simulated {selectedMethod.toUpperCase()} Flow</p>
                                <p className="text-sm">In a real app, this would redirect you to the bank/UPI app for transaction verification. (Simulated success on submit.)</p>
                            </div>
                        )}

                        <button
                            type="submit"
                            className="w-full py-3 mt-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg shadow-lg hover:scale-105 transition font-semibold"
                        >
                            Complete Secure Payment of {phase.charges}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};