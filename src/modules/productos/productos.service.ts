import { Injectable } from '@nestjs/common';
import { conexion } from '../../db';

@Injectable()
export class ProductosService {
  async listaProducto() {
    // select * from productos
    let resultado = await conexion.execute('SELECT * FROM productos');
    console.log('Resultadooo: ' + resultado);
    return resultado
  }

  async buscarProducto(id: number) {
    // select * from productos where id = ?
    let res = await conexion.execute('SELECT * FROM productos WHERE id = ?', [id]);
    return res
  }

  async crearProducto(datos: any) {
    // insert into productos(nombre, precio, descripcion) values(?, ?, ?)
    let res = await conexion.execute(
      'INSERT INTO productos (nombre, precio, descripcion) VALUES(?, ?, ?)',
      [datos.nombre, datos.precio, datos.descripcion],
    )
    return res
  }

  async actualizarProducto(id: any, datos: any) {
    // update productos set nombre = ?, precio = ?, descripcion = ? where id = ?
    let res = await conexion.execute(
      'UPDATE productos SET nombre = ?, precio = 135000, descripcion = ? WHERE id = ?',
      [datos.nombre, datos.precio, datos.descripcion, id],
    )
    return res
  }

  async eliminarProducto(id: any) {
    // delete from productos where id = ?
    let res = await conexion.execute('DELETE FROM productos WHERE id = ?', [id]);
    return res
  }
}
