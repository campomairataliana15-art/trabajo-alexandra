import { Injectable } from '@nestjs/common';
import { conexion } from '../../db';

@Injectable()
export class ProductosProveedoresService {
    async listaProductoProveedor() {
        // SELECT pp.id, pp.fecha_compra, pp.precio_total, pp.id_producto, p.nombre AS producto, pp.id_proveedor, pr.nombre AS proveedor FROM productos_proveedores pp INNER JOIN productos p ON pp.id_producto = p.id INNER JOIN proveedores pr ON pp.id_proveedor = pr.id
        let resultado = await conexion.execute(`SELECT pp.id, pp.fecha_compra, pp.precio_total, pp.id_producto, p.nombre AS producto, pp.id_proveedor, pr.nombre AS proveedor
      FROM productos_proveedores pp
      INNER JOIN productos p ON pp.id_producto = p.id
      INNER JOIN proveedores pr ON pp.id_proveedor = pr.id
    `)
        console.log('Resultadooo: ' + resultado)
        return resultado
    }

    async buscarProductoProveedor(id: number) {
        // SELECT * FROM productos_proveedores WHERE id = ?
        let res = await conexion.execute(
            'SELECT * FROM productos_proveedores WHERE id = ?',
            [id]
        )
        return res
    }

    async crearProductoProveedor(datos: any) {
        // INSERT INTO productos_proveedores (precio_total, id_producto, id_proveedor) VALUES (?, ?, ?)
        let res = await conexion.execute(
            'INSERT INTO productos_proveedores (precio_total, id_producto, id_proveedor) VALUES (?, ?, ?)',
            [datos.precio_total, datos.id_producto, datos.id_proveedor]
        )
        return res
    }

    async actualizarProductoProveedor(id: any, datos: any) {
        // UPDATE productos_proveedores SET precio_total = ?, id_producto = ?, id_proveedor = ? WHERE id = ?
        let res = await conexion.execute(
            'UPDATE productos_proveedores SET precio_total = ?, id_producto = ?, id_proveedor = ? WHERE id = ?',
            [datos.precio_total, datos.id_producto, datos.id_proveedor, id]
        )
        return res
    }

    async eliminarProductoProveedor(id: any) {
        // DELETE FROM productos_proveedores WHERE id = ?
        let res = await conexion.execute(
            'DELETE FROM productos_proveedores WHERE id = ?',
            [id]
        )
        return res
    }
}