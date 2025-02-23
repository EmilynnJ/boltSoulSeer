import React from 'react';
import { Shield, Lock, Eye, UserCheck, Scale, Clock } from 'lucide-react';

interface PolicySection {
  icon: React.ElementType;
  title: string;
  content: string[];
}

const policies: PolicySection[] = [
  {
    icon: Shield,
    title: "Privacy Policy",
    content: [
      "We collect only essential information needed to provide our services",
      "Your personal data is encrypted and stored securely",
      "We never share your information with third parties without consent",
      "You can request data deletion at any time"
    ]
  },
  {
    icon: Lock,
    title: "Security Measures",
    content: [
      "End-to-end encryption for all readings and messages",
      "Regular security audits and updates",
      "Multi-factor authentication available",
      "Secure payment processing through trusted providers"
    ]
  },
  {
    icon: Eye,
    title: "Transparency",
    content: [
      "Clear pricing with no hidden fees",
      "Detailed reader verification process",
      "Open communication about service changes",
      "Regular updates on platform improvements"
    ]
  },
  {
    icon: UserCheck,
    title: "User Rights",
    content: [
      "Right to access your personal data",
      "Right to modify your information",
      "Right to delete your account",
      "Right to export your data"
    ]
  },
  {
    icon: Scale,
    title: "Terms of Service",
    content: [
      "Users must be 18 years or older",
      "Respectful communication required",
      "No fraudulent activities allowed",
      "Compliance with local laws and regulations"
    ]
  },
  {
    icon: Clock,
    title: "Refund Policy",
    content: [
      "24-hour satisfaction guarantee",
      "Full refund for technical issues",
      "Partial refunds for interrupted sessions",
      "Case-by-case review for other situations"
    ]
  }
];

const PolicyCard = ({ policy }: { policy: PolicySection }) => {
  const Icon = policy.icon;
  
  return (
    <div className="bg-black/60 backdrop-blur-sm rounded-lg p-6">
      <div className="flex items-center gap-4 mb-4">
        <Icon size={24} className="text-pink-500" />
        <h3 className="text-2xl">{policy.title}</h3>
      </div>
      <ul className="space-y-2">
        {policy.content.map((item, index) => (
          <li key={index} className="flex items-center gap-2 text-white/80">
            <span className="w-1.5 h-1.5 bg-pink-500 rounded-full"></span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

const Policies = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-5xl text-center mb-12">Policies & Guidelines</h1>
      
      <div className="max-w-4xl mx-auto">
        <div className="bg-black/60 backdrop-blur-sm rounded-lg p-8 mb-12">
          <p className="text-lg text-white/90 text-center">
            At SoulSeer, we are committed to maintaining the highest standards of privacy, security, and transparency. 
            Our policies are designed to protect both our users and readers while ensuring a safe and trustworthy platform for spiritual guidance.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {policies.map((policy) => (
            <PolicyCard key={policy.title} policy={policy} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Policies;