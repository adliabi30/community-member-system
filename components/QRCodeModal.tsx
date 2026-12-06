"use client";

import { Download, QrCode, X } from "lucide-react";

interface QRCodeModalProps {
  member: {
    id: string;
    fullName: string;
    memberCode: string;
    qrToken: string;
  } | null;
  onClose: () => void;
}

export default function QRCodeModal({ member, onClose }: QRCodeModalProps) {
  if (!member) return null;

  const qrUrl = `/api/members/${member.id}/qrcode`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-tifid-deep/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-sm rounded-2xl border border-tifid-dark/15 bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-tifid-dark/10 pb-3">
          <div className="flex items-center gap-2 text-tifid-primary">
            <QrCode className="h-5 w-5" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider">
              Kartu Presensi QR
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal QR"
            className="rounded-lg p-1 text-tifid-dark/60 hover:bg-tifid-surface hover:text-tifid-dark"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 flex flex-col items-center text-center">
          <h3 id="qr-modal-title" className="text-lg font-bold text-tifid-dark">
            {member.fullName}
          </h3>
          <p className="mt-1 font-mono text-xs font-semibold text-tifid-primary">
            {member.memberCode}
          </p>

          <div className="mt-4 rounded-2xl border border-tifid-primary/20 bg-tifid-surface p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={qrUrl}
              alt={`QR Code ${member.fullName}`}
              className="h-52 w-52 rounded-lg bg-white"
            />
          </div>

          <p className="mt-3 text-xs text-tifid-dark/70">
            Token: <code className="font-mono">{member.qrToken}</code>
          </p>

          <div className="mt-5 flex w-full gap-2">
            <a
              href={qrUrl}
              download={`qr-${member.memberCode}.png`}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-tifid-primary px-4 py-2.5 text-sm font-bold text-tifid-deep transition hover:bg-tifid-accent"
            >
              <Download className="h-4 w-4" />
              Unduh PNG
            </a>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-tifid-dark/15 px-4 py-2.5 text-sm font-semibold text-tifid-dark hover:bg-tifid-surface"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
