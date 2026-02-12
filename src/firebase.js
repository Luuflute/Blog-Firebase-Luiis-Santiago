import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // Importas la base de datos

const firebaseConfig = {
  ,
  authDomain: "blog-clase.firebaseapp.com",
  projectId: "blog-clase",
  storageBucket: "blog-clase.firebasestorage.app",
  messagingSenderId: "652203902040",
  appId: "1:652203902040:web:b28095c27e2b48daa8762d"
};

// Inicializamos la App
const app = initializeApp(firebaseConfig);

// Inicializamos el servicio y lo exportamos para usarlo en otros archivos
export const db = getFirestore(app);
export default app;