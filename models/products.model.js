import {
    collection,
    getDocs,
    getDoc,
    addDoc,
    deleteDoc,
    doc
} from "firebase/firestore";
import { database } from "../config/firebase.js";

const productsCollection = collection(database, "products");

async function getAllProducts() {
    const snapshot = await getDocs(productsCollection);
    const products = [];

    for (let i = 0; i < snapshot.docs.length; i++) {
        const document = snapshot.docs[i];
        const product = { id: document.id, ...document.data() };
        products.push(product);
    }

    return products;
}

async function getProductById(id) {
    const productReference = doc(database, "products", id);
    const document = await getDoc(productReference);

    if (!document.exists()) {
        return null;
    }

    return { id: document.id, ...document.data() };
}

async function createProduct(newProduct) {
    const createdDocument = await addDoc(productsCollection, newProduct);
    return { id: createdDocument.id, ...newProduct };
}

async function deleteProduct(id) {
    const productReference = doc(database, "products", id);
    const document = await getDoc(productReference);

    if (!document.exists()) {
        return false;
    }

    await deleteDoc(productReference);
    return true;
}

export { getAllProducts, getProductById, createProduct, deleteProduct };