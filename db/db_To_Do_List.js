import { openDB } from 'idb';

const dbPromise = await openDB('my-db', 3, {
    upgrade(db) {
        db.createObjectStore('todolist', { keyPath: 'id' });
    },
});


export async function addMission(missionObj) {
    const db = await dbPromise;
    await db.put('todolist', missionObj);
    return missionObj
}

export async function deleteMission(id) {
    const db = await dbPromise;
    return await db.delete('todolist', id);
}

export async function editingMission(missionObj) {
    const db = await dbPromise;
    return await db.put('todolist', missionObj);
}

export async function getAllMission() {
    const db = await dbPromise;
    return await db.getAll('todolist');
}

export async function deleteAllMission() {
    const db = await dbPromise;
    return await db.clear('todolist');
}