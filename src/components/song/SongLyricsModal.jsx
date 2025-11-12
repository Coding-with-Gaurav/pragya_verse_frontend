import React from "react";
import { X, Copy, Download } from "lucide-react";
import { jsPDF } from "jspdf";
import { devanagariFont } from "../../utils/devnagariFont";

const SongLyricsModal = ({ isOpen, onClose, song }) => {
  if (!isOpen || !song) return null;

  // ✅ Copy Hindi lyrics
  const handleCopyLyrics = () => {
    navigator.clipboard.writeText(song.lyrics || "");
    alert("✨ गीत के बोल कॉपी कर लिए गए हैं!");
  };

  // ✅ Download Hindi lyrics as PDF with Devanagari font
  const handleDownloadPDF = () => {
    const doc = new jsPDF();

    // 👇 Embed Devanagari font
    doc.addFileToVFS("NotoSansDevanagari-Regular.ttf", devanagariFont);
    doc.addFont(
      "NotoSansDevanagari-Regular.ttf",
      "NotoSansDevanagari",
      "normal"
    );
    doc.setFont("NotoSansDevanagari");

    doc.setFontSize(16);
    doc.text(song.title || "गीत के बोल", 10, 15);

    doc.setFontSize(13);
    const text = song.lyrics || "गीत उपलब्ध नहीं है।";
    const lines = doc.splitTextToSize(text, 180);
    doc.text(lines, 10, 30);

    doc.save(`${song.title || "lyrics"}.pdf`);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn">
      <div className="relative bg-gradient-to-b from-amber-50 via-white to-amber-100 rounded-3xl shadow-2xl w-[90%] md:w-[650px] max-h-[85vh] overflow-hidden border border-amber-200">
        {/* Decorative Border */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-400"></div>

        {/* Header */}
        <div className="flex justify-between items-center px-5 py-3 bg-gradient-to-r from-amber-100 to-yellow-50 border-b border-amber-200">
          <h2 className="text-lg md:text-xl font-bold text-amber-700 tracking-wide noto-sans-devanagari">
            {song.title}
          </h2>
          <button
            onClick={onClose}
            className="text-amber-700 hover:text-amber-900 transition"
          >
            <X size={22} />
          </button>
        </div>

        {/* Sanskrit Banner */}
        <div className="text-center text-amber-700 text-sm italic py-2 border-b border-amber-200 noto-sans-devanagari">
          🕉️ ॐ भूर्भुवः स्वः ✨ तत्सवितुर्वरेण्यं ✨ भर्गो देवस्य धीमहि ✨
        </div>

        {/* Lyrics */}
        <div className="p-6 overflow-y-auto max-h-[60vh] noto-sans-devanagari">
          <p className="text-[15px] leading-relaxed text-gray-800 font-medium whitespace-pre-line">
            {song.lyrics || "गीत उपलब्ध नहीं है।"}
          </p>
        </div>

        {/* Copy + Download Buttons */}
        <div className="flex justify-between items-center px-6 py-3 bg-amber-50 border-t border-amber-200">
          <div className="flex gap-2">
            <button
              onClick={handleCopyLyrics}
              className="flex items-center gap-2 text-sm px-3 py-1.5 rounded-md bg-amber-100 text-amber-700 hover:bg-amber-200 transition"
            >
              <Copy size={16} />
              कॉपी करें
            </button>
            {/* <button
              onClick={handleDownloadPDF}
              className="flex items-center gap-2 text-sm px-3 py-1.5 rounded-md bg-amber-100 text-amber-700 hover:bg-amber-200 transition"
            >
              <Download size={16} />
              PDF डाउनलोड करें
            </button> */}
          </div>

          <span className="text-xs text-amber-800 italic font-medium noto-sans-devanagari">
            {song.category || "आध्यात्मिक गीत"}
          </span>
        </div>

        {/* Audio Player */}
        {song.audio_url && (
          <div className="px-5 py-3 bg-gradient-to-r from-amber-100 via-white to-amber-100 border-t border-amber-200">
            <audio controls className="w-full rounded-md accent-amber-600">
              <source src={song.audio_url} type="audio/mpeg" />
              आपका ब्राउज़र ऑडियो प्लेयर को सपोर्ट नहीं करता।
            </audio>
          </div>
        )}
      </div>
    </div>
  );
};

export default SongLyricsModal;
