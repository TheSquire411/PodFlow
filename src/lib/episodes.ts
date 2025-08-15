import { db } from "@/lib/firebase";
import { collection, addDoc, getDocs, query, where, Timestamp, orderBy } from "firebase/firestore";
import type { User } from "firebase/auth";

export interface Episode {
    id: string;
    title: string;
    date: string;
    duration: string;
    status: 'PROCESSED' | 'PROCESSING' | 'ERROR';
    userId: string;
    createdAt: Timestamp;
}

export async function addEpisode(user: User, fileName: string) {
    if (!user) {
        throw new Error("User must be authenticated to add an episode.");
    }
    const newEpisode = {
        title: fileName,
        date: new Date().toISOString().split('T')[0],
        duration: '00:00',
        status: 'PROCESSING' as const,
        userId: user.uid,
        createdAt: Timestamp.now(),
    };
    const docRef = await addDoc(collection(db, "episodes"), newEpisode);

    // Simulate processing delay
    setTimeout(async () => {
        const { getDoc, doc, updateDoc } = await import("firebase/firestore");
        const episodeDoc = await getDoc(doc(db, "episodes", docRef.id));
        if (episodeDoc.exists()) {
            await updateDoc(docRef, { status: 'PROCESSED', duration: '32:15' });
        }
    }, 5000);


    return { id: docRef.id, ...newEpisode };
}

export async function getEpisodes(user: User): Promise<Episode[]> {
    if (!user) {
        return [];
    }
    const q = query(collection(db, "episodes"), where("userId", "==", user.uid), orderBy("createdAt", "desc"));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    } as Episode));
}
