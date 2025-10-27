import { useState } from "react";

export default function PaymentGatewayModal({ phase, onClose, onSuccess, onFailure }) {
    const [cardNumber, setCardNumber] = useState("");
    const [paymentStatus, setPaymentStatus] = useState(null); // 'processing', 'success', 'failure'
    const [selectedMethod, setSelectedMethod] = useState("card");

    const handleSimulatedPay = (e) => {
        e.preventDefault();
        setPaymentStatus("processing");

        setTimeout(() => {
            const isSuccess = Math.random() > 0.3;
            if (isSuccess) {
                setPaymentStatus("success");
                onSuccess(phase?.id, phase?.title);
            } else {
                setPaymentStatus("failure");
                onFailure(phase?.title);
            }
        }, 1500);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-lg p-6 w-[90%] max-w-md">
                <h2 className="text-xl font-semibold mb-4 text-gray-800">
                    Pay & Enroll - {phase?.title}
                </h2>

                {paymentStatus === "processing" ? (
                    <p className="text-center text-blue-600 font-medium">
                        Processing payment...
                    </p>
                ) : paymentStatus === "success" ? (
                    <p className="text-center text-green-600 font-medium">
                        Payment successful! Redirecting...
                    </p>
                ) : paymentStatus === "failure" ? (
                    <p className="text-center text-red-600 font-medium">
                        Payment failed. Please try again.
                    </p>
                ) : (
                    <form onSubmit={handleSimulatedPay} className="space-y-4">
                        <div>
                            <label className="block text-sm text-gray-600 mb-1">
                                Select Payment Method
                            </label>
                            <select
                                value={selectedMethod}
                                onChange={(e) => setSelectedMethod(e.target.value)}
                                className="border rounded-md p-2 w-full"
                            >
                                <option value="card">Credit/Debit Card</option>
                                <option value="upi">UPI</option>
                                <option value="netbanking">Net Banking</option>
                            </select>
                        </div>

                        {selectedMethod === "card" && (
                            <div>
                                <label className="block text-sm text-gray-600 mb-1">
                                    Card Number
                                </label>
                                <input
                                    type="text"
                                    value={cardNumber}
                                    onChange={(e) => setCardNumber(e.target.value)}
                                    required
                                    className="border rounded-md p-2 w-full"
                                    placeholder="XXXX-XXXX-XXXX-XXXX"
                                />
                            </div>
                        )}

                        <div className="flex justify-end space-x-2">
                            <button
                                type="button"
                                onClick={onClose}
                                className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                            >
                                Pay Now
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}
