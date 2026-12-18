// Konfigurasi Firebase: isi sekali saja. Saat aplikasi di-update, cukup ganti index.html; file ini tetap.
// Nilainya ada di Firebase Console > Project settings > General > Your apps > Web app > Config.
export default {
  firebase: {
    apiKey: "TEMPEL_API_KEY_DI_SINI",
    authDomain: "NAMA-PROYEK.firebaseapp.com",
    projectId: "NAMA-PROYEK",
    storageBucket: "NAMA-PROYEK.appspot.com",
    messagingSenderId: "000000000000",
    appId: "1:000000000000:web:0000000000000000"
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
