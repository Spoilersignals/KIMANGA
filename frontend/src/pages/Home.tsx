import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Design Your Custom Garments</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Create unique branded apparel with our interactive design editor. Choose from templates or design from scratch.
          </p>
          <div className="space-x-4">
            <Link to="/designs/new" className="inline-block bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
              Start Designing
            </Link>
            <Link to="/templates" className="inline-block bg-primary-500 px-8 py-3 rounded-lg font-semibold hover:bg-primary-400 transition">
              Browse Templates
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Our Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="text-xl font-semibold mb-2">Interactive Editor</h3>
              <p className="text-gray-600">Create stunning designs with our powerful canvas editor</p>
            </div>
            <div className="card text-center">
              <div className="text-4xl mb-4">👕</div>
              <h3 className="text-xl font-semibold mb-2">Multiple Garments</h3>
              <p className="text-gray-600">T-shirts, hoodies, caps, and more</p>
            </div>
            <div className="card text-center">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">Track your order from design to delivery</p>
            </div>
            <div className="card text-center">
              <div className="text-4xl mb-4">🖨️</div>
              <h3 className="text-xl font-semibold mb-2">Multiple Print Methods</h3>
              <p className="text-gray-600">Screen printing, DTG, embroidery, and more</p>
            </div>
            <div className="card text-center">
              <div className="text-4xl mb-4">👨‍🎨</div>
              <h3 className="text-xl font-semibold mb-2">Artist Marketplace</h3>
              <p className="text-gray-600">Support local artists with premium templates</p>
            </div>
            <div className="card text-center">
              <div className="text-4xl mb-4">💳</div>
              <h3 className="text-xl font-semibold mb-2">Secure Payments</h3>
              <p className="text-gray-600">Safe and encrypted payment processing</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-gray-600 mb-8">Join thousands of customers creating unique branded apparel</p>
          <Link to="/register" className="btn-primary text-lg px-8 py-3">
            Create Free Account
          </Link>
        </div>
      </section>
    </div>
  );
}
