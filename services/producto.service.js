import { leerProductos, escribirProductos } from '../repositories/producto.repository.js';

export const obtenerTodos = async () => {
    return await leerProductos();
};

export const obtenerPorId = async (id) => {
    const productos = await leerProductos();
    const producto = productos.find(p => p.id === parseInt(id));
    
    if (!producto) throw new Error('NOT_FOUND: Producto no encontrado');
    return producto;
};

export const crear = async (datos) => {
    if (!datos.nombre || typeof datos.nombre !== 'string') {
        throw new Error('BAD_REQUEST: Nombre inválido o faltante');
    }
    if (typeof datos.precio !== 'number' || datos.precio <= 0) {
        throw new Error('BAD_REQUEST: Precio debe ser un número mayor a 0');
    }
    if (typeof datos.stock !== 'number' || datos.stock < 0) {
        throw new Error('BAD_REQUEST: Stock debe ser un número positivo o 0');
    }

    const productos = await leerProductos();
    
    const nuevoId = productos.length > 0 ? Math.max(...productos.map(p => p.id)) + 1 : 1;
    
    const nuevoProducto = {
        id: nuevoId,
        nombre: datos.nombre.trim(),
        precio: datos.precio,
        stock: datos.stock
    };

    productos.push(nuevoProducto);
    await escribirProductos(productos);
    
    return nuevoProducto;
};

export const eliminar = async (id) => {
    const productos = await leerProductos();
    const index = productos.findIndex(p => p.id === parseInt(id));
    
    if (index === -1) throw new Error('NOT_FOUND: Producto no encontrado');
    
    const productoEliminado = productos.splice(index, 1)[0];
    await escribirProductos(productos);
    
    return productoEliminado;
};