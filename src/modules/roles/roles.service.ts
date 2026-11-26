import { Injectable } from '@nestjs/common';
import { conexion } from '../../db';

@Injectable()
export class RolesService {
  async listaRol() {
    // SELECT * FROM roles
    let resultado = await conexion.execute('SELECT * FROM roles')
    console.log('Resultadooo: ' + resultado)
    return resultado
  }

  async buscarRol(id: number) {
    // SELECT * FROM roles WHERE id = ?
    let res = await conexion.execute('SELECT * FROM roles WHERE id = ?', [id])
    return res
  }

  async crearRol(datos: any) {
    // INSERT INTO roles (nombre, descripcion) VALUES (?, ?)
    let res = await conexion.execute(
      'INSERT INTO roles (nombre, descripcion) VALUES (?, ?)',
      [datos.nombre, datos.descripcion],
    )
    return res
  }

  async actualizarRol(id: any, datos: any) {
    // UPDATE roles SET nombre = ?, descripcion = ? WHERE id = ?
    let res = await conexion.execute(
      'UPDATE roles SET nombre = ?, descripcion = ? WHERE id = ?',
      [datos.nombre, datos.descripcion, id],
    )
    return res
  }

  async eliminarRol(id: any) {
    // DELETE FROM roles WHERE id = ?
    let res = await conexion.execute('DELETE FROM roles WHERE id = ?', [id])
    return res
  }
}