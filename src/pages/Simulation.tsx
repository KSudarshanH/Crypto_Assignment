import { useState } from 'react';
import { Play, RotateCcw, ArrowRight, User, Server, Key, Lock, Send, CheckCircle } from 'lucide-react';
import { simpleEncrypt, simpleDecrypt, generateSessionKey, generateMasterKey } from '../utils/encryption';

type SimulationStep =
  | 'idle'
  | 'request'
  | 'generate'
  | 'distribute'
  | 'userADecrypt'
  | 'forward'
  | 'userBDecrypt'
  | 'ready'
  | 'encrypt'
  | 'send'
  | 'decrypt'
  | 'complete';

export default function Simulation() {
  const [userAName, setUserAName] = useState('');
  const [userBName, setUserBName] = useState('');
  const [currentStep, setCurrentStep] = useState<SimulationStep>('idle');
  const [message, setMessage] = useState('');
  const [encryptedMessage, setEncryptedMessage] = useState('');
  const [decryptedMessage, setDecryptedMessage] = useState('');

  const [masterKeyA, setMasterKeyA] = useState('');
  const [masterKeyB, setMasterKeyB] = useState('');
  const [sessionKey, setSessionKey] = useState('');
  const [ticketForA, setTicketForA] = useState('');
  const [ticketForB, setTicketForB] = useState('');

  const stepDescriptions: Record<SimulationStep, string> = {
    idle: 'Enter names for User A and User B to begin',
    request: 'User A requests a session key from KDC to communicate with User B',
    generate: 'KDC generates a random session key for this communication',
    distribute: 'KDC encrypts session key separately for User A and User B using their master keys',
    userADecrypt: 'User A decrypts their ticket using master key to obtain session key',
    forward: 'User A forwards the encrypted ticket to User B',
    userBDecrypt: 'User B decrypts their ticket using master key to obtain session key',
    ready: 'Both users now have the session key. Enter a message to encrypt and send.',
    encrypt: 'User A encrypts the message using the session key',
    send: 'Encrypted message is transmitted to User B',
    decrypt: 'User B decrypts the message using the session key',
    complete: 'Communication complete! User B has received the original message.'
  };

  const startSimulation = () => {
    if (!userAName.trim() || !userBName.trim()) {
      alert('Please enter both user names');
      return;
    }

    const keyA = generateMasterKey(userAName);
    const keyB = generateMasterKey(userBName);

    setMasterKeyA(keyA);
    setMasterKeyB(keyB);
    setCurrentStep('request');
  };

  const nextStep = () => {
    switch (currentStep) {
      case 'request':
        setCurrentStep('generate');
        const newSessionKey = generateSessionKey();
        setSessionKey(newSessionKey);
        break;

      case 'generate':
        setCurrentStep('distribute');
        const ticketA = simpleEncrypt(`Session:${sessionKey}:For:${userBName}`, masterKeyA);
        const ticketB = simpleEncrypt(`Session:${sessionKey}:From:${userAName}`, masterKeyB);
        setTicketForA(ticketA);
        setTicketForB(ticketB);
        break;

      case 'distribute':
        setCurrentStep('userADecrypt');
        break;

      case 'userADecrypt':
        setCurrentStep('forward');
        break;

      case 'forward':
        setCurrentStep('userBDecrypt');
        break;

      case 'userBDecrypt':
        setCurrentStep('ready');
        break;

      case 'ready':
        if (!message.trim()) {
          alert('Please enter a message to encrypt');
          return;
        }
        setCurrentStep('encrypt');
        const encrypted = simpleEncrypt(message, sessionKey);
        setEncryptedMessage(encrypted);
        break;

      case 'encrypt':
        setCurrentStep('send');
        break;

      case 'send':
        setCurrentStep('decrypt');
        const decrypted = simpleDecrypt(encryptedMessage, sessionKey);
        setDecryptedMessage(decrypted);
        break;

      case 'decrypt':
        setCurrentStep('complete');
        break;
    }
  };

  const resetSimulation = () => {
    setUserAName('');
    setUserBName('');
    setCurrentStep('idle');
    setMessage('');
    setEncryptedMessage('');
    setDecryptedMessage('');
    setMasterKeyA('');
    setMasterKeyB('');
    setSessionKey('');
    setTicketForA('');
    setTicketForB('');
  };

  const canProceed = currentStep !== 'idle' && currentStep !== 'complete';

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 slide-in">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-500/20 border-2 border-blue-400 mb-4">
            <Play className="w-8 h-8 text-blue-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Interactive <span className="gradient-text">Simulation</span>
          </h1>
          <p className="text-xl text-gray-400">Experience KDC key exchange in action</p>
        </div>

        <div className="entity-card glow mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-cyan-400">Current Step:</h3>
            <div className="flex space-x-2">
              {currentStep === 'idle' && (
                <button
                  onClick={startSimulation}
                  className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-all flex items-center space-x-2"
                >
                  <Play className="w-4 h-4" />
                  <span>Start Simulation</span>
                </button>
              )}

              {canProceed && (
                <button
                  onClick={nextStep}
                  className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-all flex items-center space-x-2"
                >
                  <span>Next Step</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}

              <button
                onClick={resetSimulation}
                className="px-4 py-2 bg-red-500/80 hover:bg-red-600 text-white rounded-lg font-semibold transition-all flex items-center space-x-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset</span>
              </button>
            </div>
          </div>
          <p className="text-white text-lg">{stepDescriptions[currentStep]}</p>
        </div>

        {currentStep === 'idle' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="entity-card">
              <label className="block text-cyan-400 font-semibold mb-2">User A Name</label>
              <input
                type="text"
                value={userAName}
                onChange={(e) => setUserAName(e.target.value)}
                placeholder="Enter name for User A"
                className="w-full px-4 py-3 bg-slate-800 border border-blue-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="entity-card">
              <label className="block text-cyan-400 font-semibold mb-2">User B Name</label>
              <input
                type="text"
                value={userBName}
                onChange={(e) => setUserBName(e.target.value)}
                placeholder="Enter name for User B"
                className="w-full px-4 py-3 bg-slate-800 border border-blue-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>
        )}

        {currentStep !== 'idle' && (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <div className={`entity-card ${['request', 'userADecrypt', 'forward', 'ready', 'encrypt'].includes(currentStep) ? 'ring-2 ring-cyan-400 glow' : ''}`}>
                <div className="flex items-center space-x-3 mb-4">
                  <User className="w-8 h-8 text-cyan-400" />
                  <h3 className="text-xl font-bold text-white">User A</h3>
                </div>
                <div className="space-y-2 text-sm">
                  <p className="text-gray-400">Name: <span className="text-white font-semibold">{userAName}</span></p>
                  {masterKeyA && (
                    <div className="bg-slate-800/50 p-2 rounded border border-cyan-500/30">
                      <p className="text-cyan-400 text-xs mb-1">Master Key:</p>
                      <p className="text-white mono text-xs break-all">{masterKeyA}</p>
                    </div>
                  )}
                  {ticketForA && currentStep !== 'request' && currentStep !== 'generate' && (
                    <div className="bg-slate-800/50 p-2 rounded border border-blue-500/30">
                      <p className="text-blue-400 text-xs mb-1">Encrypted Ticket:</p>
                      <p className="text-white mono text-xs break-all">{ticketForA.substring(0, 40)}...</p>
                    </div>
                  )}
                  {sessionKey && ['userADecrypt', 'forward', 'ready', 'encrypt', 'send', 'decrypt', 'complete'].includes(currentStep) && (
                    <div className="bg-green-900/30 p-2 rounded border border-green-500/50">
                      <p className="text-green-400 text-xs mb-1 flex items-center">
                        <CheckCircle className="w-3 h-3 mr-1" /> Session Key:
                      </p>
                      <p className="text-white mono text-xs break-all">{sessionKey}</p>
                    </div>
                  )}
                </div>
              </div>

              <div className={`entity-card ${['generate', 'distribute'].includes(currentStep) ? 'ring-2 ring-blue-400 glow' : ''}`}>
                <div className="flex items-center space-x-3 mb-4">
                  <Server className="w-8 h-8 text-blue-400" />
                  <h3 className="text-xl font-bold text-white">KDC</h3>
                </div>
                <div className="space-y-2 text-sm">
                  <p className="text-gray-400">Key Distribution Center</p>
                  {sessionKey && currentStep !== 'request' && (
                    <div className="bg-slate-800/50 p-2 rounded border border-yellow-500/30">
                      <p className="text-yellow-400 text-xs mb-1 flex items-center">
                        <Key className="w-3 h-3 mr-1" /> Generated Session Key:
                      </p>
                      <p className="text-white mono text-xs break-all">{sessionKey}</p>
                    </div>
                  )}
                  {ticketForA && ticketForB && currentStep !== 'request' && currentStep !== 'generate' && (
                    <div className="space-y-2">
                      <div className="bg-cyan-900/30 p-2 rounded border border-cyan-500/30">
                        <p className="text-cyan-400 text-xs mb-1">For User A:</p>
                        <p className="text-white mono text-xs break-all">{ticketForA.substring(0, 30)}...</p>
                      </div>
                      <div className="bg-green-900/30 p-2 rounded border border-green-500/30">
                        <p className="text-green-400 text-xs mb-1">For User B:</p>
                        <p className="text-white mono text-xs break-all">{ticketForB.substring(0, 30)}...</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className={`entity-card ${['userBDecrypt', 'send', 'decrypt', 'complete'].includes(currentStep) ? 'ring-2 ring-green-400 glow' : ''}`}>
                <div className="flex items-center space-x-3 mb-4">
                  <User className="w-8 h-8 text-green-400" />
                  <h3 className="text-xl font-bold text-white">User B</h3>
                </div>
                <div className="space-y-2 text-sm">
                  <p className="text-gray-400">Name: <span className="text-white font-semibold">{userBName}</span></p>
                  {masterKeyB && (
                    <div className="bg-slate-800/50 p-2 rounded border border-green-500/30">
                      <p className="text-green-400 text-xs mb-1">Master Key:</p>
                      <p className="text-white mono text-xs break-all">{masterKeyB}</p>
                    </div>
                  )}
                  {ticketForB && ['forward', 'userBDecrypt', 'ready', 'encrypt', 'send', 'decrypt', 'complete'].includes(currentStep) && (
                    <div className="bg-slate-800/50 p-2 rounded border border-blue-500/30">
                      <p className="text-blue-400 text-xs mb-1">Encrypted Ticket:</p>
                      <p className="text-white mono text-xs break-all">{ticketForB.substring(0, 40)}...</p>
                    </div>
                  )}
                  {sessionKey && ['userBDecrypt', 'ready', 'encrypt', 'send', 'decrypt', 'complete'].includes(currentStep) && (
                    <div className="bg-green-900/30 p-2 rounded border border-green-500/50">
                      <p className="text-green-400 text-xs mb-1 flex items-center">
                        <CheckCircle className="w-3 h-3 mr-1" /> Session Key:
                      </p>
                      <p className="text-white mono text-xs break-all">{sessionKey}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {currentStep === 'ready' && (
              <div className="entity-card glow mb-6">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <Send className="w-6 h-6 text-cyan-400 mr-2" />
                  Send Encrypted Message
                </h3>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Enter your message to encrypt and send..."
                  className="w-full px-4 py-3 bg-slate-800 border border-blue-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 min-h-[100px]"
                />
              </div>
            )}

            {['encrypt', 'send', 'decrypt', 'complete'].includes(currentStep) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="entity-card">
                  <h3 className="text-lg font-bold text-white mb-3 flex items-center">
                    <Lock className="w-5 h-5 text-yellow-400 mr-2" />
                    Encrypted Message
                  </h3>
                  <div className="bg-slate-800/50 p-4 rounded border border-yellow-500/30">
                    <p className="text-white mono text-sm break-all">{encryptedMessage}</p>
                  </div>
                </div>

                {['decrypt', 'complete'].includes(currentStep) && (
                  <div className="entity-card">
                    <h3 className="text-lg font-bold text-white mb-3 flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-400 mr-2" />
                      Decrypted Message
                    </h3>
                    <div className="bg-green-900/30 p-4 rounded border border-green-500/50">
                      <p className="text-white text-sm">{decryptedMessage}</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {currentStep === 'complete' && (
              <div className="entity-card bg-gradient-to-r from-green-900/40 to-cyan-900/40 border-green-400/50 glow text-center">
                <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">Communication Successful!</h3>
                <p className="text-gray-300">
                  The message has been securely transmitted from {userAName} to {userBName} using the KDC protocol.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
