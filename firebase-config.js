// Konfigurasi Firebase: isi sekali saja. Saat aplikasi di-update, cukup ganti index.html; file ini tetap.
// Nilainya ada di Firebase Console > Project settings > General > Your apps > Web app > Config.
export default {
  firebase: {
    apiKey: "AIzaSyA7fxyfrdMD5Knbb-7mfUZ9dbG-sdZAmJs",
    authDomain: "catatan-keluarga-ce14f.firebaseapp.com",
    projectId: "catatan-keluarga-ce14f",
    storageBucket: "catatan-keluarga-ce14f.firebasestorage.app",
    messagingSenderId: "444844177988",
    appId: "1:444844177988:web:c0d5360761061d775f9a11"
  },

  // Username "mama" login sebagai mama@keluarga.example.com
  // (buat akunnya di Firebase → Authentication → Users → Add user).
  emailDomain: "keluarga.example.com",

  // Nama yang tampil untuk tiap username. "Papa"/"Mama" juga otomatis
  // mengisi pilihan "Dicatat oleh".
  names: {
    papa: "Papa",
    mama: "Mama",
    fateh: "Fateh"
  }
};
