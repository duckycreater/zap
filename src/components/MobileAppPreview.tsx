import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Download, QrCode, ExternalLink, X } from 'lucide-react';
import QRCode from 'qrcode';

interface MobileAppPreviewProps {
  isOpen: boolean;
  onClose: () => void;
}

const MobileAppPreview: React.FC<MobileAppPreviewProps> = ({ isOpen, onClose }) => {
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);

  // Generate QR code for the mobile app URL
  useEffect(() => {
    if (isOpen) {
      generateQRCode();
    }
  }, [isOpen]);

  const generateQRCode = async () => {
    setIsGenerating(true);
    try {
      // In a real app, this would be your actual mobile app URL or deep link
      const mobileAppUrl = `${window.location.origin}/mobile`;
      const qrCodeDataUrl = await QRCode.toDataURL(mobileAppUrl, {
        width: 256,
        margin: 2,
        color: {
          dark: '#22c55e', // Duolingo green
          light: '#ffffff'
        }
      });
      setQrCodeUrl(qrCodeDataUrl);
    } catch (error) {
      console.error('Error generating QR code:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-3xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-duolingo-green to-duolingo-green-dark p-3 rounded-xl">
              <Smartphone className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-duolingo-gray-800">Mobile App</h3>
              <p className="text-sm text-duolingo-gray-600">Download or scan to access</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-duolingo-gray-500 hover:text-duolingo-gray-700 rounded-xl hover:bg-duolingo-gray-100 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* QR Code Section */}
        <div className="text-center mb-8">
          <div className="bg-duolingo-gray-50 rounded-2xl p-6 mb-4">
            {isGenerating ? (
              <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-duolingo-green"></div>
              </div>
            ) : qrCodeUrl ? (
              <div className="space-y-4">
                <img
                  src={qrCodeUrl}
                  alt="QR Code for Mobile App"
                  className="mx-auto rounded-xl shadow-lg"
                />
                <div className="flex items-center justify-center space-x-2 text-duolingo-gray-600">
                  <QrCode className="h-4 w-4" />
                  <span className="text-sm">Scan with your phone camera</span>
                </div>
              </div>
            ) : (
              <div className="h-64 flex items-center justify-center text-duolingo-gray-500">
                Failed to generate QR code
              </div>
            )}
          </div>
        </div>

        {/* App Features */}
        <div className="space-y-4 mb-8">
          <h4 className="font-bold text-duolingo-gray-800 text-center">Mobile App Features</h4>
          <div className="grid grid-cols-1 gap-3">
            {[
              { icon: '🎯', title: 'Pitch Anywhere', desc: 'Create and submit pitches on the go' },
              { icon: '📚', title: 'Learn Offline', desc: 'Access lessons without internet' },
              { icon: '🏆', title: 'Track Progress', desc: 'Monitor your learning journey' },
              { icon: '🔔', title: 'Push Notifications', desc: 'Stay updated with new content' },
              { icon: '📱', title: 'Native Experience', desc: 'Optimized for mobile devices' },
              { icon: '🌙', title: 'Dark Mode', desc: 'Easy on the eyes, day or night' }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center space-x-3 p-3 bg-duolingo-gray-50 rounded-xl"
              >
                <span className="text-2xl">{feature.icon}</span>
                <div>
                  <h5 className="font-semibold text-duolingo-gray-800 text-sm">{feature.title}</h5>
                  <p className="text-xs text-duolingo-gray-600">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Download Buttons */}
        <div className="space-y-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => window.open(`${window.location.origin}/mobile`, '_blank')}
            className="w-full bg-gradient-to-r from-duolingo-green to-duolingo-green-dark text-white py-4 rounded-2xl font-bold shadow-duolingo hover:shadow-duolingo-hover transition-all flex items-center justify-center space-x-2"
          >
            <ExternalLink className="h-5 w-5" />
            <span>Open Mobile Version</span>
          </motion.button>
          
          <div className="grid grid-cols-2 gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-black text-white py-3 px-4 rounded-xl font-medium text-sm flex items-center justify-center space-x-2 opacity-50 cursor-not-allowed"
              disabled
            >
              <Download className="h-4 w-4" />
              <span>App Store</span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-duolingo-green text-white py-3 px-4 rounded-xl font-medium text-sm flex items-center justify-center space-x-2 opacity-50 cursor-not-allowed"
              disabled
            >
              <Download className="h-4 w-4" />
              <span>Play Store</span>
            </motion.button>
          </div>
          
          <p className="text-xs text-duolingo-gray-500 text-center">
            Native apps coming soon! For now, use the mobile web version.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default MobileAppPreview;