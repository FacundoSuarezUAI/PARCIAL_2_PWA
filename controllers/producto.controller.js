import * as productoService from '../services/producto.service.js';

const manejarError = (res, error) => {
    if (error.message.startsWith('NOT_FOUND')) {
        return res.status(404).json({ error: error.message.replace('NOT_FOUND: ', '') });
    }
    if (error.message.startsWith('BAD_REQUEST')) {
        return res.status(400).json({ error: error.message.replace('BAD_REQUEST: ', '') });
    }
    return res.status(500).json({ error: 'Error interno del servidor' });
};

export const obtenerTodos = async (req, res) => {
    try {
        const productos = await productoService.obtenerTodos();
        res.status(200).json(productos);
    } catch (error) {
        manejarError(res, error);
    }
};

export const obtenerPorId = async (req, res) => {
    try {
        const producto = await productoService.obtenerPorId(req.params.id);
        res.status(200).json(producto);
    } catch (error) {
        manejarError(res, error);
    }
};

export const crear = async (req, res) => {
    try {
        const nuevoProducto = await productoService.crear(req.body);
        res.status(201).json(nuevoProducto);
    } catch (error) {
        manejarError(res, error);
    }
};

export const eliminar = async (req, res) => {
    try {
        const producto = await productoService.eliminar(req.params.id);
        res.status(200).json({ mensaje: 'Producto eliminado correctamente', producto });
    } catch (error) {
        manejarError(res, error);
    }
};