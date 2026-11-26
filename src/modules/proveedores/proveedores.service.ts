import { Injectable } from '@nestjs/common';
import { conexion } from '../../db';

@Injectable()
export class ProveedoresService {
    async listaProveedor() {
        // SELECT * FROM proveedores
        let resultado = await conexion.execute('SELECT * FROM proveedores')
        console.log('Resultadooo: ' + resultado)
        return resultado
    }

    async buscarProveedor(id: number) {
        // SELECT * FROM proveedores WHERE id = ?
        let res = await conexion.execute('SELECT * FROM proveedores WHERE id = ?', [id])
        return res
    }

    async crearProveedor(datos: any) {
        // INSERT INTO proveedores (nombre, direccion, telefono) VALUES (?, ?, ?)
        let res = await conexion.execute(
            'INSERT INTO proveedores (nombre, direccion, telefono) VALUES (?, ?, ?)',
            [datos.nombre, datos.direccion, datos.telefono],
        )
        return res
    }

    async actualizarProveedor(id: any, datos: any) {
        // UPDATE proveedores SET nombre = ?, direccion = ?, telefono = ? WHERE id = ?
        let res = await conexion.execute(
            'UPDATE proveedores SET nombre = ?, direccion = ?, telefono = ? WHERE id = ?',
            [datos.nombre, datos.direccion, datos.telefono, id],
        )
        return res
    }

    async eliminarProveedor(id: any) {
        // DELETE FROM proveedores WHERE id = ?
        let res = await conexion.execute('DELETE FROM proveedores WHERE id = ?', [id])
        return res
    }
}
