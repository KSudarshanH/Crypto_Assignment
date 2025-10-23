import { ClipboardList, ArrowRight, User, Server, Key, Lock, Send } from 'lucide-react';

export default function Procedure() {
  const steps = [
    {
      phase: 'Initialization Phase',
      icon: User,
      color: 'blue',
      steps: [
        {
          number: '1',
          title: 'User Registration',
          description: 'Each user (User A and User B) registers with the Key Distribution Center (KDC).',
          details: [
            'User A shares secret key K_A with KDC',
            'User B shares secret key K_B with KDC',
            'These master keys remain constant and are securely stored'
          ]
        },
        {
          number: '2',
          title: 'Authentication Setup',
          description: 'The KDC maintains a secure database of all registered users and their master keys.',
          details: [
            'KDC stores: {UserID, MasterKey} pairs',
            'Keys are protected with strong encryption',
            'Access controls ensure only KDC can read keys'
          ]
        }
      ]
    },
    {
      phase: 'Session Key Request Phase',
      icon: Send,
      color: 'cyan',
      steps: [
        {
          number: '3',
          title: 'User A Initiates Request',
          description: 'When User A wants to communicate with User B, A sends a request to the KDC.',
          details: [
            'Request includes: A\'s identity, B\'s identity',
            'Optional: timestamp to prevent replay attacks',
            'Message format: Request(ID_A, ID_B, Timestamp)'
          ]
        },
        {
          number: '4',
          title: 'KDC Authenticates Request',
          description: 'The KDC verifies the authenticity of the request and checks user permissions.',
          details: [
            'Verifies User A is registered',
            'Verifies User B exists in the system',
            'Checks timestamp validity (if included)',
            'Validates request format and integrity'
          ]
        }
      ]
    },
    {
      phase: 'Key Generation & Distribution',
      icon: Key,
      color: 'green',
      steps: [
        {
          number: '5',
          title: 'Session Key Generation',
          description: 'The KDC generates a random session key for this communication session.',
          details: [
            'Generates random symmetric key K_s',
            'Key length appropriate for chosen algorithm (e.g., 256-bit)',
            'Key is unique to this session',
            'Uses cryptographically secure random number generator'
          ]
        },
        {
          number: '6',
          title: 'Prepare Encrypted Messages',
          description: 'KDC creates two encrypted messages containing the session key.',
          details: [
            'Message for A: E(K_A, [K_s, ID_B])',
            'Message for B: E(K_B, [K_s, ID_A])',
            'Both messages include session key K_s',
            'Each encrypted with respective master key'
          ]
        },
        {
          number: '7',
          title: 'KDC Sends Response to User A',
          description: 'The KDC sends both encrypted messages to User A.',
          details: [
            'Response includes: E(K_A, [K_s, ID_B]) + E(K_B, [K_s, ID_A])',
            'User A can decrypt first message',
            'Second message is for A to forward to B',
            'Includes timestamp/nonce for freshness'
          ]
        }
      ]
    },
    {
      phase: 'Key Exchange Phase',
      icon: ArrowRight,
      color: 'yellow',
      steps: [
        {
          number: '8',
          title: 'User A Decrypts',
          description: 'User A receives the response and decrypts their portion.',
          details: [
            'A decrypts: D(K_A, E(K_A, [K_s, ID_B]))',
            'A now has session key K_s',
            'A verifies ID_B matches intended recipient',
            'A keeps second encrypted message for B'
          ]
        },
        {
          number: '9',
          title: 'User A Forwards to User B',
          description: 'User A sends the encrypted message meant for B.',
          details: [
            'A sends to B: E(K_B, [K_s, ID_A])',
            'A cannot decrypt this message',
            'B is the only one who can decrypt it',
            'Secure delivery through existing channels'
          ]
        },
        {
          number: '10',
          title: 'User B Decrypts',
          description: 'User B receives and decrypts the message from A.',
          details: [
            'B decrypts: D(K_B, E(K_B, [K_s, ID_A]))',
            'B now has session key K_s',
            'B verifies ID_A matches expected sender',
            'Both users now share the same session key'
          ]
        }
      ]
    },
    {
      phase: 'Secure Communication Phase',
      icon: Lock,
      color: 'purple',
      steps: [
        {
          number: '11',
          title: 'Encrypt Messages',
          description: 'User A encrypts messages using the session key.',
          details: [
            'A encrypts plaintext: C = E(K_s, Plaintext)',
            'Uses symmetric encryption (e.g., AES)',
            'Fast and efficient encryption',
            'Can include MAC for integrity'
          ]
        },
        {
          number: '12',
          title: 'Transmit Encrypted Message',
          description: 'User A sends the encrypted message to User B.',
          details: [
            'Sends ciphertext C over the network',
            'Message is protected from eavesdropping',
            'Only User B can decrypt it',
            'Can be transmitted over insecure channels'
          ]
        },
        {
          number: '13',
          title: 'Decrypt Messages',
          description: 'User B receives and decrypts the message.',
          details: [
            'B decrypts: Plaintext = D(K_s, C)',
            'Verifies message integrity (if MAC included)',
            'Reads the original message',
            'Process repeats for ongoing communication'
          ]
        },
        {
          number: '14',
          title: 'Session Termination',
          description: 'After communication ends, the session key is discarded.',
          details: [
            'Session key K_s is deleted',
            'New session requires new key',
            'Master keys remain for future sessions',
            'Provides forward secrecy'
          ]
        }
      ]
    }
  ];

  const colorClasses: Record<string, { bg: string; text: string; border: string }> = {
    blue: { bg: 'bg-blue-500', text: 'text-blue-400', border: 'border-blue-400' },
    cyan: { bg: 'bg-cyan-500', text: 'text-cyan-400', border: 'border-cyan-400' },
    green: { bg: 'bg-green-500', text: 'text-green-400', border: 'border-green-400' },
    yellow: { bg: 'bg-yellow-500', text: 'text-yellow-400', border: 'border-yellow-400' },
    purple: { bg: 'bg-purple-500', text: 'text-purple-400', border: 'border-purple-400' }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12 slide-in">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-500/20 border-2 border-blue-400 mb-4">
            <ClipboardList className="w-8 h-8 text-blue-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="gradient-text">Procedure</span>
          </h1>
          <p className="text-xl text-gray-400">Step-by-step guide to KDC key exchange protocol</p>
        </div>

        <div className="space-y-12">
          {steps.map((phase, phaseIndex) => {
            const PhaseIcon = phase.icon;
            const colors = colorClasses[phase.color];

            return (
              <div key={phaseIndex} className="relative">
                <div className="entity-card border-l-4" style={{ borderLeftColor: `var(--tw-border-opacity)` }}>
                  <div className="flex items-center space-x-3 mb-6">
                    <div className={`w-12 h-12 rounded-lg ${colors.bg} flex items-center justify-center`}>
                      <PhaseIcon className="w-6 h-6 text-white" />
                    </div>
                    <h2 className={`text-2xl font-bold ${colors.text}`}>{phase.phase}</h2>
                  </div>

                  <div className="space-y-6">
                    {phase.steps.map((step, stepIndex) => (
                      <div key={stepIndex} className="bg-slate-800/30 rounded-lg p-6 border border-slate-700/50 hover:border-blue-500/50 transition-all">
                        <div className="flex items-start space-x-4">
                          <div className={`flex-shrink-0 w-10 h-10 rounded-full ${colors.bg} flex items-center justify-center text-white font-bold text-lg`}>
                            {step.number}
                          </div>
                          <div className="flex-1">
                            <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                            <p className="text-gray-300 mb-4">{step.description}</p>
                            <div className="bg-slate-900/50 rounded-lg p-4 border border-blue-500/20">
                              <p className="text-sm font-semibold text-cyan-400 mb-2">Details:</p>
                              <ul className="space-y-2">
                                {step.details.map((detail, detailIndex) => (
                                  <li key={detailIndex} className="text-sm text-gray-400 flex items-start">
                                    <span className="text-cyan-400 mr-2">→</span>
                                    <span className="mono">{detail}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {phaseIndex < steps.length - 1 && (
                  <div className="flex justify-center my-6">
                    <ArrowRight className="w-8 h-8 text-cyan-400 transform rotate-90 animated-arrow" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 entity-card bg-gradient-to-r from-blue-900/40 to-cyan-900/40 border-cyan-400/30">
          <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
            <Server className="w-6 h-6 text-cyan-400 mr-2" />
            Key Takeaways
          </h3>
          <ul className="space-y-3 text-gray-300">
            <li className="flex items-start">
              <span className="text-cyan-400 mr-3 text-xl">•</span>
              <span>The KDC never shares master keys between users</span>
            </li>
            <li className="flex items-start">
              <span className="text-cyan-400 mr-3 text-xl">•</span>
              <span>Each session uses a unique, temporary session key</span>
            </li>
            <li className="flex items-start">
              <span className="text-cyan-400 mr-3 text-xl">•</span>
              <span>Users can only decrypt messages encrypted with their own master key</span>
            </li>
            <li className="flex items-start">
              <span className="text-cyan-400 mr-3 text-xl">•</span>
              <span>The KDC doesn't need to be involved in the actual message exchange</span>
            </li>
            <li className="flex items-start">
              <span className="text-cyan-400 mr-3 text-xl">•</span>
              <span>Session keys are discarded after use, providing forward secrecy</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
