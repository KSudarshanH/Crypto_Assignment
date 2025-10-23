import { ArrowRight, Key, Lock, Shield } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  return (
    <div className="min-h-screen pt-16 flex items-center justify-center bg-pattern">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center space-y-8">
          <div className="float-animation">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-blue-500/20 border-2 border-blue-400 mb-6">
              <Key className="w-12 h-12 text-blue-400" />
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 slide-in">
            Key Exchange with
            <br />
            <span className="gradient-text">Trusted Third Party</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto slide-in" style={{ animationDelay: '0.2s' }}>
            Interactive Virtual Lab for Understanding Key Distribution Center (KDC) Protocol
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-4xl mx-auto">
            <div className="entity-card card-hover text-center">
              <Lock className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Secure</h3>
              <p className="text-gray-400">Cryptographic key exchange with trusted authority</p>
            </div>

            <div className="entity-card card-hover text-center">
              <Shield className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Authenticated</h3>
              <p className="text-gray-400">Verified communication between parties</p>
            </div>

            <div className="entity-card card-hover text-center">
              <Key className="w-12 h-12 text-blue-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Efficient</h3>
              <p className="text-gray-400">Streamlined key distribution process</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
            <button
              onClick={() => onNavigate('aim')}
              className="group px-8 py-4 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold text-lg transition-all glow-on-hover flex items-center space-x-2"
            >
              <span>Start Exploring</span>
              <ArrowRight className="w-5 h-5 arrow-flow" />
            </button>

            <button
              onClick={() => onNavigate('simulation')}
              className="px-8 py-4 bg-transparent border-2 border-cyan-400 hover:bg-cyan-400/10 text-cyan-400 rounded-lg font-semibold text-lg transition-all"
            >
              Try Simulation
            </button>
          </div>

          <div className="mt-16 pt-8 border-t border-blue-500/20">
            <p className="text-gray-400 text-sm">
              A cryptography project demonstrating secure key distribution using Key Distribution Center
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
