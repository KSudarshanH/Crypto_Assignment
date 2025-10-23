import { Crosshair, CheckCircle, Code, Eye, BookOpen, Play } from 'lucide-react';
import { useEffect, useRef } from 'react';

export default function Objective() {
  const objectivesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = objectivesRef.current?.querySelectorAll('.scroll-reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const objectives = [
    {
      icon: BookOpen,
      color: 'blue',
      title: 'Understand Key Distribution Fundamentals',
      description: 'Gain comprehensive knowledge of symmetric key cryptography, the challenges of secure key distribution, and the role of trusted third parties in establishing secure communications.'
    },
    {
      icon: Code,
      color: 'cyan',
      title: 'Implement KDC Protocol',
      description: 'Develop a working implementation of a Key Distribution Center protocol, including authentication mechanisms, session key generation, and secure key distribution to communicating parties.'
    },
    {
      icon: CheckCircle,
      color: 'green',
      title: 'Secure Key Exchange Between Communicating Parties',
      description: 'To implement a secure mechanism for key exchange between two entities (users) through the KDC without directly transmitting the secret key between them.'
    },
    {
      icon: Eye,
      color: 'yellow',
      title: 'Authentication and Session Key Generation',
      description: 'To simulate the authentication process where users authenticate themselves with the KDC, and a secure session key is generated for their communication.'
    },
    {
      icon: Play,
      color: 'purple',
      title: 'Evaluate System Vulnerabilities',
      description: 'Identify potential security weaknesses in KDC-based systems, understand attack vectors like replay attacks and man-in-the-middle attacks, and explore mitigation strategies.'
    }
   
  ];

  const colorClasses: Record<string, { bg: string; border: string; icon: string }> = {
    blue: { bg: 'bg-blue-500/10', border: 'border-blue-400/40', icon: 'text-blue-400' },
    cyan: { bg: 'bg-cyan-500/10', border: 'border-cyan-400/40', icon: 'text-cyan-400' },
    green: { bg: 'bg-green-500/10', border: 'border-green-400/40', icon: 'text-green-400' },
    yellow: { bg: 'bg-yellow-500/10', border: 'border-yellow-400/40', icon: 'text-yellow-400' },
    purple: { bg: 'bg-purple-500/10', border: 'border-purple-400/40', icon: 'text-purple-400' },
    pink: { bg: 'bg-pink-500/10', border: 'border-pink-400/40', icon: 'text-pink-400' }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 slide-in">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-500/20 border-2 border-blue-400 mb-4">
            <Crosshair className="w-8 h-8 text-blue-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Project <span className="gradient-text">Objectives</span>
          </h1>
          <p className="text-xl text-gray-400">What we aim to achieve with this implementation</p>
        </div>

        <div className="entity-card glow-on-hover mb-12">
          <h2 className="text-2xl font-bold text-white mb-4">Primary Goal</h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            This project aims to provide a <span className="text-cyan-400 font-semibold">comprehensive understanding</span> of
            how trusted third-party key distribution works in practice. Through interactive simulation and clear visualization,
            users will grasp the complete lifecycle of secure key exchange from initial request to encrypted communication.
          </p>
        </div>

        <div ref={objectivesRef} className="space-y-6">
          {objectives.map((objective, index) => {
            const Icon = objective.icon;
            const colors = colorClasses[objective.color];

            return (
              <div
                key={index}
                className="scroll-reveal entity-card card-hover"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    <div className={`w-16 h-16 rounded-xl ${colors.bg} border-2 ${colors.border} flex items-center justify-center`}>
                      <Icon className={`w-8 h-8 ${colors.icon}`} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <span className="text-2xl font-bold text-white">{index + 1}.</span>
                      <h3 className="text-2xl font-semibold text-white">{objective.title}</h3>
                    </div>
                    <p className="text-gray-300 text-lg leading-relaxed">
                      {objective.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 entity-card bg-gradient-to-r from-blue-900/40 to-cyan-900/40 border-cyan-400/30">
          <h3 className="text-2xl font-bold text-white mb-4">Expected Learning Outcomes</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="text-lg font-semibold text-cyan-400 mb-2">Technical Skills</h4>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Understanding symmetric encryption</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Key management principles</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Protocol implementation skills</span>
                </li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="text-lg font-semibold text-cyan-400 mb-2">Conceptual Understanding</h4>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Trust models in cryptography</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Security trade-offs</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Real-world applications</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
