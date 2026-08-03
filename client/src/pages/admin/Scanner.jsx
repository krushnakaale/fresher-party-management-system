import React from "react";
import QRScanner from "../../components/admin/QRScanner.jsx";

const Scanner = () => (
  <div>
    <h1 className="font-display text-2xl font-bold mb-2">QR Scanner</h1>
    <p className="text-muted text-sm mb-6">
      Point the camera at a student&apos;s pass to verify and mark entry.
    </p>
    <QRScanner />
  </div>
);

export default Scanner;
