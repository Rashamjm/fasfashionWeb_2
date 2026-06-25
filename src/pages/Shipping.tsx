import { Truck, MapPin, Clock } from 'lucide-react';

export default function Shipping() {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl font-bold text-stone-900 mb-4">Shipping & Delivery</h1>
          <p className="text-stone-600">Island-wide delivery across Sri Lanka</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          {[
            { icon: Truck, title: 'Flat Rate', desc: 'රු. 450 island-wide' },
            { icon: MapPin, title: 'Free Delivery', desc: 'On orders over රු. 10,000' },
            { icon: Clock, title: 'Fast Delivery', desc: '1-7 business days' },
          ].map((item, i) => (
            <div key={i} className="bg-stone-50 p-6 rounded-xl text-center">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <item.icon className="text-amber-700" size={24} />
              </div>
              <h3 className="font-semibold text-stone-900">{item.title}</h3>
              <p className="text-stone-600 text-sm mt-1">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="prose prose-stone max-w-none text-stone-600">
          <h2 className="text-xl font-semibold text-stone-900 mt-8 mb-4">Delivery Times</h2>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Colombo & suburbs: 1-3 business days</li>
            <li>Major cities (Kandy, Galle, Kurunegala, Anuradhapura): 2-4 business days</li>
            <li>Other areas: 3-7 business days</li>
          </ul>

          <h2 className="text-xl font-semibold text-stone-900 mt-8 mb-4">Order Processing</h2>
          <p className="mb-4">
            Orders are processed within 24 hours on business days. You will receive a confirmation SMS and email once your order is dispatched.
          </p>

          <h2 className="text-xl font-semibold text-stone-900 mt-8 mb-4">Tracking</h2>
          <p className="mb-4">
            Once your order is shipped, you will receive a tracking number via SMS to monitor your delivery status.
          </p>

          <h2 className="text-xl font-semibold text-stone-900 mt-8 mb-4">Cash on Delivery</h2>
          <p>
            Cash on Delivery is available for most locations. Please have the exact amount ready when the delivery arrives.
          </p>
        </div>
      </div>
    </div>
  );
}
