// src/components/layout/AuthLayout.jsx
import { Lock, Smartphone } from 'lucide-react';
import ImageSlider from '../auth/ImageSlider';
import { motion } from 'framer-motion';

export default function AuthLayout({ children, title, subtitle, icon = 'lock', className = '' }) {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* LEFT – FORM */}
      <motion.div
        className="flex-1 flex items-center justify-center p-6 lg:p-12"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div className={`w-full ${className || 'max-w-2xl'} space-y-9`}>
          {/* Header */}
          <div className="flex items-center gap-4">
            <motion.div
              className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-lg"
              whileHover={{ scale: 1.06 }}
            >
              {icon === 'lock' ? (
                <Lock className="h-8 w-8 text-white" strokeWidth={1.5} />
              ) : (
                <Smartphone className="h-8 w-8 text-white" strokeWidth={1.5} />
              )}
            </motion.div>

            <div>
              <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                {title}
              </h1>
              {subtitle && (
                <p className="mt-1.5 text-base text-gray-600 font-medium">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          {/* Card */}
          <motion.div
            className="bg-white/80 backdrop-blur-sm rounded-3xl p-9 shadow-xl border border-gray-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            {children}
          </motion.div>
        </div>
      </motion.div>

      {/* RIGHT – SLIDER */}
      <motion.div
        className="hidden lg:block flex-1 relative overflow-hidden bg-gradient-to-b from-slate-100 to-slate-200"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
      >
        <div className="absolute inset-0 bg-black/5" />
        <ImageSlider />
      </motion.div>
    </div>
  );
}