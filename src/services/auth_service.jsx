import { auth, googleProvider } from "../api/firebase";
import { signInWithPopup } from "firebase/auth";
import { api } from "../api/api";

async function loginWithGoogle() {
  try {
    // 1) Firebase popup
    const result = await signInWithPopup(auth, googleProvider);

    // 2) Получаем Firebase ID token
    const idToken = await result.user.getIdToken();

    console.log("FIREBASE TOKEN:", idToken);

    // 3) Отправляем на твой backend
    const res = await api.post("/social-auth/firebase-login/", {
      token: idToken,
    });

    console.log("Backend response:", res.data);

    // 4) Сохраняем свои access/refresh
    localStorage.setItem("access", res.data.access);
    localStorage.setItem("refresh", res.data.refresh);
    localStorage.setItem("user", JSON.stringify(res.data.user));

    return { success: true };
  } catch (err) {
    console.error("GOOGLE AUTH ERROR:", err);
    return { success: false, error: err };
  }
}

export default loginWithGoogle;
