import fs from 'fs/promises';

const FILE_PATH = './data/productos.json';

export const leerProductos = async () => {
    try {
        const data = await fs.readFile(FILE_PATH, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        if (error.code === 'ENOENT') {
            return [];
        }
        throw new Error(`DATABASE_ERROR: No se pudo procesar el archivo JSON - ${error.message}`);
    }
};

export const escribirProductos = async (productos) => {
    try {
        await fs.writeFile(FILE_PATH, JSON.stringify(productos, null, 2));
    } catch (error) {
        throw new Error(`DATABASE_ERROR: Error al guardar los datos - ${error.message}`);
    }
};