import { QRCodeSVG } from "qrcode.react";

interface QRCodeDisplayProps {
  value: string;
  size?: number;
}

function QRCodeDisplay({ value, size = 160 }: QRCodeDisplayProps) {
  return (
    <div className="inline-flex rounded-xl border-2 border-slate-200 bg-white p-3">
      <QRCodeSVG
        value={value}
        size={size}
        level="M"
        bgColor="#ffffff"
        fgColor="#1e293b"
      />
    </div>
  );
}

export default QRCodeDisplay;
