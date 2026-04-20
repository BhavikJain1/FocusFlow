import { 
  collection, 
  addDoc, 
  getDocs, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  where 
} from "firebase/firestore";
import { db } from "./firebase";

const TASKS_COLLECTION = "tasks";

export const taskService = {
  getTasks: async (userId) => {
    try {
      const q = query(collection(db, TASKS_COLLECTION), where("userId", "==", userId));
      const querySnapshot = await getDocs(q);
      const tasks = [];
      querySnapshot.forEach((doc) => {
        tasks.push({ id: doc.id, ...doc.data() });
      });
      return tasks;
    } catch (error) {
      console.error("Error fetching tasks:", error);
      // Fallback for when Firebase isn't configured yet, so the UI doesn't crash completely
      return []; 
    }
  },

  addTask: async (taskData) => {
    try {
      const newTaskData = {
        ...taskData,
        completed: false,
        createdAt: Date.now()
      };
      
      const docRef = await addDoc(collection(db, TASKS_COLLECTION), newTaskData);
      return {
        id: docRef.id,
        ...newTaskData
      };
    } catch (error) {
      console.error("Error adding task:", error);
      throw error;
    }
  },

  updateTask: async (updatedTask) => {
    try {
      const taskRef = doc(db, TASKS_COLLECTION, updatedTask.id);
      
      // We don't want to save the id field inside the document itself
      const { id, ...dataToUpdate } = updatedTask;
      
      await updateDoc(taskRef, dataToUpdate);
      return updatedTask;
    } catch (error) {
      console.error("Error updating task:", error);
      throw error;
    }
  },

  deleteTask: async (taskId) => {
    try {
      await deleteDoc(doc(db, TASKS_COLLECTION, taskId));
      return taskId;
    } catch (error) {
      console.error("Error deleting task:", error);
      throw error;
    }
  }
};
