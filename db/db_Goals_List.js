import { openDB } from 'idb';

const dbPromise = await openDB('my-db', 3, {
    upgrade(db) {
        db.createObjectStore('goals', { keyPath: 'id' });
    },
});


export async function addGoal(obj) {
    const db = await dbPromise;
    await db.put('goals', obj);
}

export async function deleteGoal(id) {
    const db = await dbPromise;
    await db.delete('goals', id);
}

export async function editingGoal(obj) {
    const db = await dbPromise;
    await db.put('goals', obj);
}

export async function getAllGoals() {
    const db = await dbPromise;
    const goals = await db.getAll('goals');

    return goals.sort((a, b) => a.order - b.order);
}

export async function deleteAllGoals() {
    const db = await dbPromise;
    await db.clear('goals');
}