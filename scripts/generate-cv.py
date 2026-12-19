"""
Generate public/CV_Developer.pdf with embedded profile photo and QR code.

Usage:
  python scripts/generate-cv.py

To use your own photo or QR image, place:
  - public/images/avatar.jpg (falls back to public/images/moond-avatar.png)
  - public/images/qr-web.png (falls back to an auto-generated QR for the portfolio URL)
"""

from __future__ import annotations

import io
import os
from pathlib import Path

import cv2
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
PUBLIC_DIR = ROOT / "public"
IMAGES_DIR = PUBLIC_DIR / "images"
OUTPUT_PDF = PUBLIC_DIR / "CV_Developer.pdf"
PORTFOLIO_URL = "https://moondgame.github.io/dev-portfolio/"


def load_avatar_jpeg(target_w: int = 606, target_h: int = 450) -> tuple[bytes, int, int]:
    """Load avatar.jpg or moond-avatar.png, composite onto the sidebar header tone, and encode as JPEG."""
    candidates = [
        IMAGES_DIR / "avatar.jpg",
        IMAGES_DIR / "avatar.png",
        IMAGES_DIR / "moond-avatar.png",
    ]
    avatar_path = next((p for p in candidates if p.exists()), None)
    if avatar_path is None:
        raise FileNotFoundError(f"No avatar image found in {IMAGES_DIR}")

    # Match the PDF sidebar photo box fill (0.78, 0.76, 0.75) -> RGB (199, 194, 191)
    bg = Image.new("RGB", (target_w, target_h), (199, 194, 191))
    src = Image.open(avatar_path)
    src = ImageOps.exif_transpose(src)

    if src.mode in ("RGBA", "LA") or ("transparency" in src.info):
        rgba = src.convert("RGBA")
        # Fit with padding so transparent avatars look balanced inside the header box
        scale = min((target_w * 0.88) / rgba.width, (target_h * 0.92) / rgba.height)
        new_size = (max(1, int(rgba.width * scale)), max(1, int(rgba.height * scale)))
        resized = rgba.resize(new_size, Image.Resampling.LANCZOS)
        x = (target_w - new_size[0]) // 2
        y = target_h - new_size[1]  # anchor cleanly to bottom of photo box
        bg.paste(resized, (x, y), resized)
    else:
        rgb = src.convert("RGB")
        bg = ImageOps.fit(rgb, (target_w, target_h), method=Image.Resampling.LANCZOS)

    buf = io.BytesIO()
    bg.save(buf, format="JPEG", quality=92, optimize=True)
    return buf.getvalue(), target_w, target_h


def load_qr_jpeg(size_px: int = 320) -> tuple[bytes, int, int]:
    """Load custom QR image if present, or generate a scannable QR code for the portfolio URL."""
    candidates = [
        IMAGES_DIR / "QR Web.png",
        IMAGES_DIR / "qr-web.png",
    ]
    qr_path = next((p for p in candidates if p.exists()), None)
    if qr_path is not None:
        img = Image.open(qr_path).convert("RGB")
        img = ImageOps.fit(img, (size_px, size_px), method=Image.Resampling.NEAREST)
    else:
        encoder = cv2.QRCodeEncoder_create()
        matrix = encoder.encode(PORTFOLIO_URL)
        # Add 2-module quiet zone
        padded = cv2.copyMakeBorder(matrix, 2, 2, 2, 2, cv2.BORDER_CONSTANT, value=255)
        img = Image.fromarray(padded).convert("RGB").resize(
            (size_px, size_px), Image.Resampling.NEAREST
        )

    buf = io.BytesIO()
    img.save(buf, format="JPEG", quality=95)
    return buf.getvalue(), size_px, size_px


def build_pdf() -> bytes:
    avatar_bytes, av_w, av_h = load_avatar_jpeg()
    qr_bytes, qr_w, qr_h = load_qr_jpeg()

    content_stream = """0.11 0.11 0.11 rg
32 792 531 22 re f
0.87 0.85 0.85 rg
32 28 202 748 re f
0.78 0.76 0.75 rg
32 626 202 150 re f
q 202 0 0 150 32 626 cm /ImAvatar Do Q
0.12 0.12 0.12 rg
BT /F2 9 Tf 46 602 Td (KONTAK) Tj ET
0.18 0.18 0.18 rg
BT /F1 9 Tf 46 584 Td (WA: [Nomor WhatsApp]) Tj
0 -15 Td (Email: moondgame1@gmail.com) Tj
0 -15 Td (Web: github.com/moondgame) Tj
0 -15 Td (Lokasi: Lombok, Indonesia \\(WITA\\)) Tj ET
0.11 0.11 0.11 rg
46 520 174 2 re f
0.11 0.11 0.11 rg
BT /F2 11 Tf 46 498 Td (PENDIDIKAN) Tj ET
0.18 0.18 0.18 rg
BT /F2 9 Tf 46 479 Td ([Tahun Masuk - Sekarang]) Tj
0 -13 Td /F1 9 Tf ([Nama Universitas / Kampus]) Tj
0 -13 Td ([Program Studi / Jurusan]) Tj
0 -20 Td /F2 9 Tf ([Tahun Masuk - Lulus]) Tj
0 -13 Td /F1 9 Tf ([Nama SMA / SMK]) Tj
0 -13 Td ([Jurusan]) Tj ET
0.4 0.4 0.4 RG 0.8 w 46 396 m 220 396 l S
0.11 0.11 0.11 rg
BT /F2 11 Tf 46 374 Td (KEMAMPUAN) Tj ET
0.18 0.18 0.18 rg
BT /F1 8.5 Tf 46 356 Td (- Game Dev: Browser Engines,) Tj
0 -12 Td (  React-Konva 2D, Roblox \\(Luau\\),) Tj
0 -12 Td (  Unity \\(C#\\)) Tj
0 -15 Td (- Web & App: React, TypeScript,) Tj
0 -12 Td (  JS, Tailwind CSS, PWA, APK) Tj
0 -15 Td (- Backend: Firebase, Supabase,) Tj
0 -12 Td (  Zustand, IndexedDB) Tj
0 -15 Td (- 3D & UI: 3D Modeling, Asset) Tj
0 -12 Td (  Design, UI/UX & Prototyping) Tj
0 -15 Td (- Vision & IoT: Python, OpenCV,) Tj
0 -12 Td (  MediaPipe, ESP32) Tj ET
0.4 0.4 0.4 RG 0.8 w 46 184 m 220 184 l S
1 1 1 rg 46 50 174 118 re f
0.5 0.5 0.5 RG 0.8 w 46 50 174 118 re S
q 70 0 0 70 98 86 cm /ImQR Do Q
0.2 0.2 0.2 RG 0.7 w 98 86 70 70 re S
0.2 0.2 0.2 rg
BT /F2 8.5 Tf 92 68 Td (PORTOFOLIO & WEB) Tj
-4 -11 Td /F1 7.5 Tf (Pindai QR untuk lihat karya) Tj ET
0.11 0.11 0.11 rg
BT /F2 30 Tf 256 734 Td (MOOND) Tj ET
0.35 0.35 0.35 rg
BT /F1 9.5 Tf 256 714 Td ([Nama Lengkap Anda]) Tj ET
0.11 0.11 0.11 rg
256 676 4 28 re f
BT /F2 9.5 Tf 267 694 Td (GAME, WEB & APP DEVELOPER) Tj
0 -13 Td (3D & UI DESIGNER) Tj ET
0.15 0.15 0.15 RG 1 w 256 656 m 560 656 l S
0.11 0.11 0.11 rg
BT /F2 11.5 Tf 256 632 Td (PROFIL) Tj ET
0.18 0.18 0.18 rg
BT /F1 9.5 Tf 256 612 Td (Pengembang dan desainer multidisiplin yang berfokus pada) Tj
0 -14 Td (pengembangan game interaktif, aplikasi web dan mobile) Tj
0 -14 Td (responsif, aset serta desain 3D, desain UI/UX, dan) Tj
0 -14 Td (prototipe computer vision. Terbiasa menggabungkan logika) Tj
0 -14 Td (pemrograman dengan komposisi visual yang bersih untuk) Tj
0 -14 Td (menghasilkan produk digital siap pakai.) Tj ET
0.15 0.15 0.15 RG 1 w 256 520 m 560 520 l S
0.11 0.11 0.11 rg
BT /F2 11.5 Tf 256 498 Td (PROYEK PILIHAN) Tj ET
0.15 0.15 0.15 rg
BT /F2 9.5 Tf 256 476 Td (Blox Blast Mini) Tj
0 -13 Td /F1 8.5 Tf (Game Developer - Web, Offline PWA & Android APK) Tj
0 -13 Td /F1 9 Tf (- Game block puzzle responsif dengan mode offline PWA) Tj
0 -12 Td (  dan dukungan paket APK Android.) Tj
0 -22 Td /F2 9.5 Tf (Pita & Petal) Tj
0 -13 Td /F1 8.5 Tf (Web App & UI Designer - React 19, Konva, Zustand & IndexedDB) Tj
0 -13 Td /F1 9 Tf (- Aplikasi desainer buket 2D interaktif dengan penyimpanan) Tj
0 -12 Td (  lokal IndexedDB dan state Zustand.) Tj
0 -22 Td /F2 9.5 Tf (Jadwal Kuliah Realtime) Tj
0 -13 Td /F1 8.5 Tf (Full-Stack Web Developer - PWA, Firebase Firestore & .ICS) Tj
0 -13 Td /F1 9 Tf (- Aplikasi jadwal kuliah tersinkronisasi real-time dengan) Tj
0 -12 Td (  Firestore serta fitur ekspor kalender .ICS.) Tj
0 -22 Td /F2 9.5 Tf (Retrolens \\(trenn\\)) Tj
0 -13 Td /F1 8.5 Tf (Computer Vision Developer - Python, OpenCV & MediaPipe) Tj
0 -13 Td /F1 9 Tf (- Prototipe filter webcam berbasis pelacakan tangan) Tj
0 -12 Td (  \\(hand-tracking\\) secara real-time.) Tj ET
0.15 0.15 0.15 RG 1 w 256 218 m 560 218 l S
0.11 0.11 0.11 rg
BT /F2 11.5 Tf 256 196 Td (DATA DIRI & TAMBAHAN) Tj ET
0.18 0.18 0.18 rg
BT /F2 9 Tf 256 174 Td (Tempat, Tgl Lahir) Tj
0 -16 Td (Domisili) Tj
0 -16 Td (Bahasa) Tj
0 -16 Td (Pengalaman Kerja) Tj
0 -16 Td (Sertifikasi) Tj
0 -16 Td (Status) Tj ET
BT /F2 9 Tf 344 174 Td (:) Tj
0 -16 Td (:) Tj
0 -16 Td (:) Tj
0 -16 Td (:) Tj
0 -16 Td (:) Tj
0 -16 Td (:) Tj ET
BT /F1 9 Tf 356 174 Td ([Kota, DD Bulan YYYY]) Tj
0 -16 Td (Lombok, Nusa Tenggara Barat) Tj
0 -16 Td (Indonesia \\(Aktif\\), [Inggris / Lainnya]) Tj
0 -16 Td ([Nama Perusahaan / Freelance & Tahun]) Tj
0 -16 Td ([Nama Sertifikat / Penghargaan]) Tj
0 -16 Td (Terbuka untuk kolaborasi & freelance) Tj ET""".encode("latin-1")

    objects: list[bytes] = [
        b"1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
        b"2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
        (
            b"3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] "
            b"/Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> "
            b"/XObject << /ImAvatar 7 0 R /ImQR 8 0 R >> >> >>\nendobj\n"
        ),
        (
            f"4 0 obj\n<< /Length {len(content_stream)} >>\nstream\n".encode("latin-1")
            + content_stream
            + b"\nendstream\nendobj\n"
        ),
        b"5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
        b"6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n",
        (
            f"7 0 obj\n<< /Type /XObject /Subtype /Image /Width {av_w} /Height {av_h} "
            f"/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode "
            f"/Length {len(avatar_bytes)} >>\nstream\n".encode("latin-1")
            + avatar_bytes
            + b"\nendstream\nendobj\n"
        ),
        (
            f"8 0 obj\n<< /Type /XObject /Subtype /Image /Width {qr_w} /Height {qr_h} "
            f"/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode "
            f"/Length {len(qr_bytes)} >>\nstream\n".encode("latin-1")
            + qr_bytes
            + b"\nendstream\nendobj\n"
        ),
    ]

    pdf = bytearray(b"%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
    offsets = [0]
    for obj in objects:
        offsets.append(len(pdf))
        pdf.extend(obj)

    xref_offset = len(pdf)
    pdf.extend(f"xref\n0 {len(objects) + 1}\n0000000000 65535 f \n".encode("latin-1"))
    for off in offsets[1:]:
        pdf.extend(f"{off:010d} 00000 n \n".encode("latin-1"))

    pdf.extend(
        (
            f"trailer\n<< /Size {len(objects) + 1} /Root 1 0 R >>\n"
            f"startxref\n{xref_offset}\n%%EOF\n"
        ).encode("latin-1")
    )
    return bytes(pdf)


if __name__ == "__main__":
    os.makedirs(PUBLIC_DIR, exist_ok=True)
    pdf_bytes = build_pdf()
    OUTPUT_PDF.write_bytes(pdf_bytes)
    print(f"Generated {OUTPUT_PDF} ({len(pdf_bytes)} bytes)")
