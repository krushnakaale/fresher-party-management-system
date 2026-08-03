import React, { useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import toast from "react-hot-toast";
import api from "../../services/api";

const resultStyles = {
  SUCCESS: { bg: "bg-emerald-400/10", border: "border-emerald-400/40", text: "text-emerald-300", icon: "✅" },
  ALREADY_USED: { bg: "bg-amber-400/10", border: "border-amber-400/40", text: "text-amber-300", icon: "⚠️" },
  INVALID: { bg: "bg-red-400/10", border: "border-red-400/40", text: "text-red-300", icon: "❌" },
  PAYMENT_PENDING: { bg: "bg-red-400/10", border: "border-red-400/40", text: "text-red-300", icon: "❌" },
};

const QRScanner = () => {
  const scannerRef = useRef(null);
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const containerId = "qr-reader";

  const verifyToken = async (token) => {
    if (busy) return;
    setBusy(true);
    try {
      const { data } = await api.post("/verify-entry", { token });
      setResult({ result: data.result, message: data.message, student: data.student });
    } catch (err) {
      setResult({
        result: err.response?.data?.result || "INVALID",
        message: err.response?.data?.message || "Invalid QR pass",
      });
    } finally {
      setBusy(false);
    }
  };

  const startScanning = async () => {
    setResult(null);
    const scanner = new Html5Qrcode(containerId);
    scannerRef.current = scanner;
    try {
      await scanner.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: { width: 250, height: 250 } },
        (decodedText) => {
          verifyToken(decodedText.trim());
        },
        () => {}
      );
      setScanning(true);
    } catch (err) {
      toast.error("Could not access camera. Check browser permissions.");
    }
  };

  const stopScanning = async () => {
    if (scannerRef.current) {
      try {
        await scannerRef.current.stop();
        await scannerRef.current.clear();
      } catch {
        /* no-op */
      }
    }
    setScanning(false);
  };

  useEffect(() => {
    return () => {
      stopScanning();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const style = result ? resultStyles[result.result] : null;

  return (
    <div className="max-w-md mx-auto">
      <div
        id={containerId}
        className="rounded-2xl overflow-hidden border border-white/10 bg-black aspect-square"
      />

      <div className="flex gap-3 mt-4">
        {!scanning ? (
          <button
            onClick={startScanning}
            className="flex-1 px-5 py-3 rounded-full bg-neon-pink text-white font-display text-sm hover:shadow-neon"
          >
            Start Scanner
          </button>
        ) : (
          <button
            onClick={stopScanning}
            className="flex-1 px-5 py-3 rounded-full border border-white/15 font-display text-sm hover:border-neon-cyan"
          >
            Stop Scanner
          </button>
        )}
      </div>

      {result && (
        <div className={`mt-6 rounded-2xl border p-6 text-center ${style.bg} ${style.border}`}>
          <p className="text-3xl mb-2">{style.icon}</p>
          <p className={`font-display text-lg font-bold ${style.text}`}>{result.message}</p>
          {result.student && (
            <div className="mt-3 text-sm text-ink">
              <p className="font-medium">{result.student.fullName}</p>
              <p className="text-muted">
                {result.student.department} · {result.student.year}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default QRScanner;
