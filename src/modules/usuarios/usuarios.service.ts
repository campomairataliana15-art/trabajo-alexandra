import { Injectable } from '@nestjs/common';
import { conexion } from '../../db';

@Injectable()
export class UsuariosService {
    async listaUsuario() {
        // SELECT * FROM usuarios
        let resultado = await conexion.execute('SELECT * FROM usuarios');
        console.log('Resultadooo: ' + resultado);
        return resultado;
    }

    async buscarUsuario(id: number) {
        // SELECT * FROM usuarios WHERE id = ?
        let res = await conexion.execute('SELECT * FROM usuarios WHERE id = ?', [id]);
        return res;
    }

    async crearUsuario(datos: any) {
        // INSERT INTO usuarios (nombre, apellido, correo, id_rol) VALUES (?, ?, ?, ?)
        let res = await conexion.execute(
            'INSERT INTO usuarios (nombre, apellido, correo, id_rol) VALUES (?, ?, ?, ?)',
            [datos.nombre, datos.apellido, datos.correo, datos.id_rol],
        );
        return res;
    }

    async actualizarUsuario(id: any, datos: any) {
        // UPDATE usuarios SET nombre = ?, apellido = ?, correo = ?, id_rol = ? WHERE id = ?
        let res = await conexion.execute(
            'UPDATE usuarios SET nombre = ?, apellido = ?, correo = ?, id_rol = ? WHERE id = ?',
            [datos.nombre, datos.apellido, datos.correo, datos.id_rol, id],
        );
        return res;
    }

    async eliminarUsuario(id: any) {
        // DELETE FROM usuarios WHERE id = ?
        let res = await conexion.execute('DELETE FROM usuarios WHERE id = ?', [id]);
        return res;
    }
}
