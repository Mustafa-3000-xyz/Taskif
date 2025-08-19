import { openDB } from 'idb';

const dbPromise = await openDB('my-db', 3, {
    upgrade(db) {
        db.createObjectStore('notes', { keyPath: 'id' });
    },
});


export async function addNote(obj) {
    const db = await dbPromise;
    await db.put('notes', obj);
}

export async function deleteNote(id) {
    const db = await dbPromise;
    await db.delete('notes', id);
}

export async function editingNote(obj) {
    const db = await dbPromise;
    await db.put('notes', obj);
}

export async function getAllNotes() {
    const db = await dbPromise;
    const notes =  await db.getAll('notes');

    return notes.sort((a , b) => a.order - b.order);
}

export async function deleteAllNotes() {
    const db = await dbPromise;
    await db.clear('notes');
}