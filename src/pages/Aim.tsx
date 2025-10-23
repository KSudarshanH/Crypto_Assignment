import { Target, Shield, Users, CheckCircle } from 'lucide-react';

export default function Aim() {
  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12 slide-in">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-500/20 border-2 border-blue-400 mb-4">
            <Target className="w-8 h-8 text-blue-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Project <span className="gradient-text">Aim</span>
          </h1>
          <p className="text-xl text-gray-400">Understanding the purpose of KDC-based key exchange</p>
        </div>

        <div className="entity-card glow-on-hover mb-8">
          <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
            <Shield className="w-8 h-8 text-cyan-400 mr-3" />
            Main Objective
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed mb-4">
            To implement and demonstrate a <span className="text-cyan-400 font-semibold">secure key exchange mechanism</span> using a
            <span className="text-blue-400 font-semibold"> Trusted Third Party (Key Distribution Center)</span> that enables two parties
            to communicate securely without pre-shared keys.
          </p>
          <p className="text-lg text-gray-300 leading-relaxed">
            This project showcases how a centralized Key Distribution Center can facilitate secure communication between users
            by generating and distributing session keys in a cryptographically secure manner.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="entity-card card-hover">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Security Goal</h3>
                <p className="text-gray-400">
                  Establish a secure communication channel between two users through encrypted session keys
                  distributed by a trusted authority.
                </p>
              </div>
            </div>
          </div>

          <div className="entity-card card-hover">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-400" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Practical Application</h3>
                <p className="text-gray-400">
                  Demonstrate real-world cryptographic protocols used in enterprise systems,
                  Kerberos authentication, and secure messaging platforms.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="entity-card bg-gradient-to-r from-blue-900/40 to-cyan-900/40 border-cyan-400/30">
          <h3 className="text-2xl font-bold text-white mb-4">About Experiment</h3>
          <ul className="space-y-3">
            <li className="flex items-start text-gray-300">
              <span className="text-cyan-400 mr-3 text-xl"></span>
              <span>In this experiment, we simulate a secure communication scenario between two users (say, User A and User B) over an insecure network. A Key Distribution Center (KDC) acts as a trusted third party that generates and distributes a session key to both users. The session key is used to encrypt and decrypt messages, ensuring confidentiality and integrity.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
