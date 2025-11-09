import React from 'react';

interface PayPalButtonProps {
  amount: number;
  onSuccess: (details: any) => void;
  onError: (error: any) => void;
}

const PayPalButton: React.FC<PayPalButtonProps> = ({ amount }) => {
  // Este componente requiere la integración del SDK de PayPal
  // Para producción, deberás configurar las credenciales de PayPal
  
  const handlePayPalClick = () => {
    console.log('Iniciando pago con PayPal por $', amount);
    // Aquí iría la lógica de integración con PayPal SDK
    // window.paypal.Buttons({...}).render('#paypal-button-container');
  };

  return (
    <div>
      <div id="paypal-button-container">
        <button
          onClick={handlePayPalClick}
          className="w-full bg-yellow-400 text-gray-900 py-3 px-6 rounded-lg hover:bg-yellow-500 font-semibold flex items-center justify-center gap-2"
        >
          <span>Pagar con</span>
          <span className="font-bold">PayPal</span>
        </button>
      </div>
      <p className="text-xs text-gray-500 mt-2 text-center">
        Serás redirigido a PayPal para completar el pago
      </p>
    </div>
  );
};

export default PayPalButton;