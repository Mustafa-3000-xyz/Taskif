import { openDB } from "idb";

const dbPromise = openDB("my-db", 4, {
    upgrade(db) {
        if (!db.objectStoreNames.contains("goals")) {
            db.createObjectStore("goals", { keyPath: "id" });
        }
        if (!db.objectStoreNames.contains("notes")) {
            db.createObjectStore("notes", { keyPath: "id" });
        }
        if (!db.objectStoreNames.contains("todolist")) {
            db.createObjectStore("todolist", { keyPath: "id" });
        }
    },
});

export default dbPromise;
