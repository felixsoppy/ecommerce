
  import { initializeApp } from "firebase/app";
  import { getDatabase } from "firebase/database";
 
  const firebaseConfig = {
    apiKey: "AIzaSyDoXO-Xi6qL4dgKWiATQfsDc2BWXzQMe0M",
    authDomain: "ecommerce-85895.firebaseapp.com",
    databaseURL: "https://ecommerce-85895-default-rtdb.firebaseio.com",
    projectId: "ecommerce-85895",
    storageBucket: "ecommerce-85895.firebasestorage.app",
    messagingSenderId: "10666061823",
    appId: "1:10666061823:web:25deeef589f8de5540c1ca"
  };

  
  const app = initializeApp(firebaseConfig);
  export const database = getDatabase(app)