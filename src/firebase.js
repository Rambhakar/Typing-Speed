import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, getDocs } from "firebase/firestore";

const firebaseConfig = {
   apiKey: "YOUR_KEY",
   authDomain: "YOUR_DOMAIN",
   projectId: "YOUR_ID",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

export const saveScore = async (name, wpm) => {
   await addDoc(collection(db, "scores"), {
      name,
      wpm,
      created: Date.now(),
   });
};

export const getScores = async () => {
   const snapshot = await getDocs(collection(db, "scores"));
   return snapshot.docs.map((doc) => doc.data());
};
