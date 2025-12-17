import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
} from "firebase/firestore";
import { db } from "../firebase";
import { getSentiment } from "../utils/sentiment";
import { getTags } from "../utils/tags";

const FEEDBACK_COLLECTION = "feedback";

export const addFeedback = async (content) => {
  const sentiment = getSentiment(content);
  const tags = getTags(content);

  return addDoc(collection(db, FEEDBACK_COLLECTION), {
    userId: "demo-user",
    content,
    sentiment,
    tags,
    createdAt: new Date(),
  });
};

export const getFeedbacks = async () => {
  const q = query(
    collection(db, FEEDBACK_COLLECTION),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};
