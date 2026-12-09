import { signInWithEmailAndPassword, signOut, onAuthStateChanged, EmailAuthProvider, reauthenticateWithCredential } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
import { auth, firebaseConfigured } from "./firebase.js";

export function observeSession(callback) {
  if (!firebaseConfigured) {
    callback(null, null);
    return () => {};
  }
  return onAuthStateChanged(auth, user => {
    callback(user || null, user ? { name: user.email || "Pengguna", role: "Akun login" } : null);
  });
}

export async function login(email, password) {
  if (!firebaseConfigured) throw new Error("Konfigurasi Firebase belum diisi.");
  return signInWithEmailAndPassword(auth, email, password);
}

export async function logout() {
  if (auth) await signOut(auth);
}

export async function reauthenticate(password) {
  if(!auth?.currentUser?.email) throw new Error("Sesi login tidak ditemukan. Silakan login ulang.");
  const user=auth.currentUser;
  const hasPasswordProvider=(user.providerData||[]).some(provider=>provider.providerId==="password");
  if(!hasPasswordProvider) throw new Error("Akun "+user.email+" tidak menggunakan login Email/Password. Login ulang dengan metode akun yang benar sebelum menghapus data.");
  const credential=EmailAuthProvider.credential(user.email,password);
  try {
    await reauthenticateWithCredential(user,credential);
  } catch(error) {
    if(error?.code==="auth/invalid-credential" || error?.code==="auth/wrong-password" || error?.code==="auth/invalid-login-credentials") {
      throw new Error("Password tidak cocok untuk akun "+user.email+". Gunakan password akun Firebase Authentication yang dipakai saat login aplikasi, bukan password database atau API key.");
    }
    if(error?.code==="auth/too-many-requests") throw new Error("Terlalu banyak percobaan password. Tunggu beberapa saat sebelum mencoba lagi.");
    throw error;
  }
  return true;
}
