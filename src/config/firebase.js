import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, sendPasswordResetEmail, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { getFirestore, setDoc, doc, collection, query, where, getDocs } from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyAJeaiQbzLmo1xu3m01spO3duKvewHmsog",
  authDomain: "chat-app-at-3e1b9.firebaseapp.com",
  projectId: "chat-app-at-3e1b9",
  storageBucket: "chat-app-at-3e1b9.firebasestorage.app",
  messagingSenderId: "274601706833",
  appId: "1:274601706833:web:3b533c45740f4178b83f70"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (username, email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password); //return an object and is stored in res
    const user = res.user;
    await setDoc(doc(db, "users", user.uid), { //setDoc rewrites/edits data & doc is for reference of file that we want to edit
      id: user.uid,
      username: username.toLowerCase(),
      email,
      name: "",
      avatar: "",
      bio: "Hey, There i am using chat app",
      lastSeen: Date.now()
    })
    await setDoc(doc(db, "chats", user.uid), {
      chatsData: []
    })
  } catch (error) {
    console.error(error)
    toast.error(error.code.split('/')[1].split('-').join(" "));
  }
}

const login = async (email, password) => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    console.error(error)
    toast.error(error.code.split('/')[1].split('-').join(" "))
  }
}

const logout = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error(error)
    toast.error(error.code.split('/')[1].split('-').join(" "));
  }
}

const resetPass = async (email) => {
  if(!email){
    toast.error("Enter your email");
    return null;
  }
  try {
    const userRef = collection(db, 'users');
    const q = query(userRef, where("email", "==", email));
    const querySnap = await getDocs(q);
    if(!querySnap.empty){
      await sendPasswordResetEmail(auth, email);
      toast.success("Reset Email Sent");
    }
    else{
      toast.error("Email Doesn't exists");
    }
  } catch (error) {
    toast.error(error.message);
  }
}


export { signup, login, logout, auth, db, resetPass }