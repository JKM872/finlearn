"use client";

import { WifiOff, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";

export default function OfflinePage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card max-w-md w-full text-center"
      >
        <div className="w-20 h-20 rounded-full bg-gray-100 dark:bg-gray-800 mx-auto mb-6 flex items-center justify-center">
          <WifiOff className="w-10 h-10 text-gray-400" />
        </div>
        
        <h1 className="text-2xl font-bold mb-2">Brak połączenia</h1>
        <p className="text-[var(--muted)] mb-6">
          Wygląda na to, że jesteś offline. Sprawdź połączenie z internetem i spróbuj ponownie.
        </p>
        
        <div className="space-y-3">
          <button
            onClick={() => window.location.reload()}
            className="btn btn-primary w-full flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-5 h-5" />
            Spróbuj ponownie
          </button>
          
          <div className="text-sm text-[var(--muted)]">
            <p className="mb-2">Gdy jesteś offline, możesz:</p>
            <ul className="text-left space-y-1 ml-4">
              <li>• Przeglądać wcześniej załadowane fiszki</li>
              <li>• Kontynuować sesje Pomodoro</li>
              <li>• Przeglądać notatki lokalne</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
