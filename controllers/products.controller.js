import {
    obtenerTodosLosProductos,
    obtenerProductoPorId,
    crearNuevoProducto,
    eliminarProductoPorId
} from "../services/products.service.js";

async function getProducts(request, response) {
    try {
        const products = await obtenerTodosLosProductos();
        response.status(200).json(products);
    } catch (error) {
        response.status(500).json({ mensaje: "Error al obtener los productos" });
    }
}

async function getProduct(request, response) {
    try {
        const id = request.params.id;
        const product = await obtenerProductoPorId(id);

        if (product === null) {
            return response.status(404).json({ mensaje: "Producto no encontrado" });
        }

        response.status(200).json(product);
    } catch (error) {
        response.status(500).json({ mensaje: "Error al obtener el producto" });
    }
}

async function createNewProduct(request, response) {
    try {
        const name = request.body.name;
        const price = request.body.price;
        const stock = request.body.stock;
        const category = request.body.category;
        const description = request.body.description;

        if (!name || !price || !stock || !category || !description) {
            return response.status(400).json({
                mensaje: "Faltan datos: name, price, stock, category y description son obligatorios"
            });
        }

        if (typeof price !== "number" || typeof stock !== "number") {
            return response.status(400).json({
                mensaje: "price y stock deben ser números"
            });
        }

        const newProduct = {
            name: name,
            price: price,
            stock: stock,
            category: category,
            description: description
        };

        const createdProduct = await crearNuevoProducto(newProduct);
        response.status(201).json(createdProduct);
    } catch (error) {
        response.status(500).json({ mensaje: "Error al crear el producto" });
    }
}

async function removeProduct(request, response) {
    try {
        const id = request.params.id;
        const wasDeleted = await eliminarProductoPorId(id);

        if (wasDeleted === false) {
            return response.status(404).json({ mensaje: "Producto no encontrado" });
        }

        response.status(200).json({ mensaje: "Producto eliminado correctamente" });
    } catch (error) {
        response.status(500).json({ mensaje: "Error al eliminar el producto" });
    }
}

export { getProducts, getProduct, createNewProduct, removeProduct };