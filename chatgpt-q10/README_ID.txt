CHATGPT Q10 — SOURCE 0.4

Target: BlackBerry Q10 / BB10 10.3.x.
Isi folder ini adalah source WebWorks, bukan file BAR.

Fitur: koneksi langsung ke OpenAI Responses API; API key disimpan di localStorage perangkat; UI ringkas untuk Q10.

Peringatan: API key tersimpan tanpa enkripsi. Jangan commit API key ke GitHub atau membagikan screenshot yang menampilkannya. Penggunaan OpenAI API ditagihkan terpisah dari langganan ChatGPT.

Build BAR memerlukan BlackBerry 10 WebWorks SDK/Packager dan komponen Native SDK yang sesuai. Runner GitHub Actions standar tidak menyediakannya. Workflow di .github/workflows/chatgpt-q10-source.yml hanya memvalidasi dan mengarsipkan source, bukan mengklaim menghasilkan BAR.

Koneksi langsung juga perlu diuji pada Q10 karena dukungan TLS, sertifikat, whitelist, dan WebWorks 10.3 mungkin membatasi akses API.
