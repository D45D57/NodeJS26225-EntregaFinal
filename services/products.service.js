import {
    getAllProducts,
    getProductById,
    createProduct,
    deleteProduct
} from "../models/products.model.js";

async function obtenerTodosLosProductos() {
    const products = await getAllProducts();
    return products;
}

async function obtenerProductoPorId(id) {
    const product = await getProductById(id);
    return product;
}

async function crearNuevoProducto(newProduct) {
    const createdProduct = await createProduct(newProduct);
    return createdProduct;
}

async function eliminarProductoPorId(id) {
    const wasDeleted = await deleteProduct(id);
    return wasDeleted;
}

export {
    obtenerTodosLosProductos,
    obtenerProductoPorId,
    crearNuevoProducto,
    eliminarProductoPorId
};