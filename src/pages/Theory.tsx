import { Book, Server, Users, Key, Lock, ArrowRight } from 'lucide-react';

export default function Theory() {
  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 slide-in">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-500/20 border-2 border-blue-400 mb-4">
            <Book className="w-8 h-8 text-blue-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="gradient-text">Theory</span> & Concepts
          </h1>
          <p className="text-xl text-gray-400">Understanding Key Distribution Center protocol</p>
        </div>

        <div className="space-y-8">
          <div className="entity-card glow-on-hover">
            <h2 className="text-3xl font-bold text-white mb-4 flex items-center">
              <Server className="w-8 h-8 text-cyan-400 mr-3" />
              What is a Key Distribution Center (KDC)?
            </h2>
            <p className="text-lg text-gray-300 leading-relaxed mb-4">
              A <span className="text-cyan-400 font-semibold">Key Distribution Center (KDC)</span> is a trusted third-party service
              that manages and distributes cryptographic keys to authorized parties. It acts as a central authority that both
              communicating parties trust to securely generate and distribute session keys.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              The KDC maintains shared secret keys with each registered user, enabling it to securely communicate key material
              without exposing keys to unauthorized parties.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="entity-card card-hover">
              <h3 className="text-2xl font-semibold text-white mb-4 flex items-center">
                <Lock className="w-6 h-6 text-green-400 mr-2" />
                Symmetric Key Cryptography
              </h3>
              <p className="text-gray-300 mb-3">
                In symmetric cryptography, the same key is used for both encryption and decryption. This method is fast
                and efficient for large amounts of data.
              </p>
              <div className="bg-slate-800/50 p-4 rounded-lg border border-blue-500/20">
                <p className="text-sm text-gray-400 mb-2 font-semibold">Key Properties:</p>
                <ul className="text-sm text-gray-400 space-y-1">
                  <li>• Fast encryption/decryption</li>
                  <li>• Same key for both operations</li>
                  <li>• Requires secure key exchange</li>
                  <li>• Examples: AES, DES, 3DES</li>
                </ul>
              </div>
            </div>

            <div className="entity-card card-hover">
              <h3 className="text-2xl font-semibold text-white mb-4 flex items-center">
                <Key className="w-6 h-6 text-blue-400 mr-2" />
                Session Keys
              </h3>
              <p className="text-gray-300 mb-3">
                A session key is a temporary symmetric key used for encrypting messages during a single communication session.
                It's generated freshly for each session.
              </p>
              <div className="bg-slate-800/50 p-4 rounded-lg border border-blue-500/20">
                <p className="text-sm text-gray-400 mb-2 font-semibold">Advantages:</p>
                <ul className="text-sm text-gray-400 space-y-1">
                  <li>• Temporary and unique per session</li>
                  <li>• Limits exposure if compromised</li>
                  <li>• Can be discarded after use</li>
                  <li>• Provides forward secrecy</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="entity-card bg-gradient-to-br from-blue-900/40 to-slate-900/60 border-blue-400/30">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
              <Users className="w-7 h-7 text-cyan-400 mr-3" />
              How KDC Protocol Works
            </h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                  1
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-semibold text-white mb-2">Initial Setup</h4>
                  <p className="text-gray-300">
                    Each user (A and B) shares a secret key with the KDC. These master keys are established during
                    user registration and remain constant.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-center">
                <ArrowRight className="w-6 h-6 text-cyan-400 animated-arrow" />
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center text-white font-bold">
                  2
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-semibold text-white mb-2">Session Key Request</h4>
                  <p className="text-gray-300">
                    When User A wants to communicate with User B, A sends a request to the KDC asking for a session key
                    to communicate with B.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-center">
                <ArrowRight className="w-6 h-6 text-cyan-400 animated-arrow" />
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white font-bold">
                  3
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-semibold text-white mb-2">Key Generation & Distribution</h4>
                  <p className="text-gray-300">
                    The KDC generates a random session key and creates two encrypted messages: one for A (encrypted with A's master key)
                    and one for B (encrypted with B's master key). Both messages contain the session key.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-center">
                <ArrowRight className="w-6 h-6 text-cyan-400 animated-arrow" />
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-yellow-500 flex items-center justify-center text-white font-bold">
                  4
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-semibold text-white mb-2">Key Exchange</h4>
                  <p className="text-gray-300">
                    User A decrypts their portion to obtain the session key and forwards the encrypted message
                    meant for B. User B decrypts it with their master key to get the same session key.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-center">
                <ArrowRight className="w-6 h-6 text-cyan-400 animated-arrow" />
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center text-white font-bold">
                  5
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-semibold text-white mb-2">Secure Communication</h4>
                  <p className="text-gray-300">
                    Both users now have the same session key and can encrypt/decrypt messages between themselves
                    without further involvement from the KDC.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="entity-card">
            <h3 className="text-2xl font-bold text-white mb-4">Security Considerations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4">
                <h4 className="text-lg font-semibold text-red-400 mb-2">Threats</h4>
                <ul className="text-gray-300 text-sm space-y-1">
                  <li>• Man-in-the-middle attacks</li>
                  <li>• Replay attacks</li>
                  <li>• KDC compromise</li>
                  <li>• Session key interception</li>
                </ul>
              </div>
              <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-4">
                <h4 className="text-lg font-semibold text-green-400 mb-2">Protections</h4>
                <ul className="text-gray-300 text-sm space-y-1">
                  <li>• Encrypted key distribution</li>
                  <li>• Timestamps and nonces</li>
                  <li>• Strong master key protection</li>
                  <li>• Short session key lifetime</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
