// Firebase configuration and service functions
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, getDocs, doc, updateDoc, deleteDoc, getDoc } from 'firebase/firestore';

// Firebase configuration (replace with your actual config)
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-auth-domain",
  projectId: "your-project-id",
  storageBucket: "your-storage-bucket",
  messagingSenderId: "your-messaging-sender-id",
  appId: "your-app-id"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Tournament CRUD operations
export const tournamentService = {
  // Create a new tournament
  async create(tournament) {
    try {
      const docRef = await addDoc(collection(db, 'tournaments'), {
        ...tournament,
        createdAt: new Date(),
        status: 'Pendente'
      });
      return { id: docRef.id, ...tournament };
    } catch (error) {
      console.error('Error creating tournament:', error);
      throw error;
    }
  },

  // Get all tournaments
  async getAll() {
    try {
      const querySnapshot = await getDocs(collection(db, 'tournaments'));
      const tournaments = [];
      querySnapshot.forEach((doc) => {
        tournaments.push({ id: doc.id, ...doc.data() });
      });
      return tournaments;
    } catch (error) {
      console.error('Error fetching tournaments:', error);
      throw error;
    }
  },

  // Get tournament by ID
  async getById(id) {
    try {
      const docRef = doc(db, 'tournaments', id);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() };
      } else {
        return null;
      }
    } catch (error) {
      console.error('Error fetching tournament:', error);
      throw error;
    }
  },

  // Update tournament
  async update(id, updates) {
    try {
      const docRef = doc(db, 'tournaments', id);
      await updateDoc(docRef, updates);
      return { id, ...updates };
    } catch (error) {
      console.error('Error updating tournament:', error);
      throw error;
    }
  },

  // Delete tournament
  async delete(id) {
    try {
      await deleteDoc(doc(db, 'tournaments', id));
      return true;
    } catch (error) {
      console.error('Error deleting tournament:', error);
      throw error;
    }
  }
};

// Player CRUD operations
export const playerService = {
  // Create a new player
  async create(player) {
    try {
      const docRef = await addDoc(collection(db, 'players'), {
        ...player,
        createdAt: new Date()
      });
      return { id: docRef.id, ...player };
    } catch (error) {
      console.error('Error creating player:', error);
      throw error;
    }
  },

  // Get all players
  async getAll() {
    try {
      const querySnapshot = await getDocs(collection(db, 'players'));
      const players = [];
      querySnapshot.forEach((doc) => {
        players.push({ id: doc.id, ...doc.data() });
      });
      return players;
    } catch (error) {
      console.error('Error fetching players:', error);
      throw error;
    }
  },

  // Get player by ID
  async getById(id) {
    try {
      const docRef = doc(db, 'players', id);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() };
      } else {
        return null;
      }
    } catch (error) {
      console.error('Error fetching player:', error);
      throw error;
    }
  },

  // Update player
  async update(id, updates) {
    try {
      const docRef = doc(db, 'players', id);
      await updateDoc(docRef, updates);
      return { id, ...updates };
    } catch (error) {
      console.error('Error updating player:', error);
      throw error;
    }
  },

  // Delete player
  async delete(id) {
    try {
      await deleteDoc(doc(db, 'players', id));
      return true;
    } catch (error) {
      console.error('Error deleting player:', error);
      throw error;
    }
  }
};

export default { tournamentService, playerService };