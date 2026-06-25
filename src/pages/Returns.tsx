import { RotateCcw, CheckCircle, XCircle } from 'lucide-react';

export default function Returns() {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <RotateCcw className="text-amber-700" size={28} />
          </div>
          <h1 className="font-serif text-4xl font-bold text-stone-900 mb-4">Returns & Exchanges</h1>
          <p className="text-stone-600">Easy 30-day return policy for your peace of mind</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
          <div className="bg-green-50 p-6 rounded-xl">
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle className="text-green-600" size={24} />
              <h3 className="font-semibold text-stone-900">Items We Accept</h3>
            </div>
            <ul className="list-disc pl-6 text-stone-600 space-y-2">
              <li>Unused items with original tags</li>
              <li>Items returned within 30 days</li>
              <li>Items with original packaging</li>
              <li>Defective or incorrect items</li>
            </ul>
          </div>

          <div className="bg-red-50 p-6 rounded-xl">
            <div className="flex items-center gap-3 mb-4">
              <XCircle className="text-red-600" size={24} />
              <h3 className="font-semibold text-stone-900">Items We Cannot Accept</h3>
            </div>
            <ul className="list-disc pl-6 text-stone-600 space-y-2">
              <li>Worn, washed, or altered items</li>
              <li>Items without original tags</li>
              <li>Intimate wear for hygiene reasons</li>
              <li>Items damaged by customer misuse</li>
            </ul>
          </div>
        </div>

        <div className="prose prose-stone max-w-none text-stone-600">
          <h2 className="text-xl font-semibold text-stone-900 mt-8 mb-4">How to Return</h2>
          <ol className="list-decimal pl-6 mb-4 space-y-2">
            <li>Contact us at hello@fasfashion.com or call +94 11 234 5678 within 30 days.</li>
            <li>Pack the item securely with the original tags attached.</li>
            <li>Send the package to our Colombo return center.</li>
            <li>Once received and inspected, your refund will be processed within 7-14 business days.</li>
          </ol>

          <h2 className="text-xl font-semibold text-stone-900 mt-8 mb-4">Refunds</h2>
          <p className="mb-4">
            Refunds will be issued to the original payment method. For Cash on Delivery orders, refunds will be processed via bank transfer.
          </p>

          <h2 className="text-xl font-semibold text-stone-900 mt-8 mb-4">Exchanges</h2>
          <p>
            Exchanges are available for different sizes or colors subject to stock availability. Please contact us to arrange an exchange.
          </p>
        </div>
      </div>
    </div>
  );
}
