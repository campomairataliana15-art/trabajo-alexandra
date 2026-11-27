import { ConflictException, Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { conexion } from '../../db';

@Injectable()
export class AccesoService {
    async logeo(datos: any) {
        // SELECT correo,password from usuarios where correo = 'muñoz@gmail.com'
        // validar si existe el correo y la contraseña
        let { correo, password } = datos
        let [res]: any = await conexion.execute('SELECT * FROM usuarios WHERE correo=? ',
            [correo])

        // correo y el password => {correo:dfdf, password:jncjn},{correo:dfdf, password:jncjn}
        let resEncript = await bcrypt.compare(password, res[0].password)
        let [buscando] = await conexion.execute('SELECT * FROM usuarios WHERE password = ?', [resEncript])
        if (resEncript) {
            return {
                mensaje: "Tu logeo es correcto",
            };
        } else {
            return{
               mensaje: "Tu logeo es incorrecto" ,
            };
             
        }
    }

    async registro(datos: any) {
        let nombre = datos.nombre
        let correo = datos.correo
        let password = datos.password
        let id_rol = datos?.id_rol
        //let {nombre,email,password,id_rol}=datos
        //insert into usuarios(nombre,email,password,id_rol) values (?,?,?,?)
        let escriptar = await bcrypt.hash(password, 10)
        let respuesta = await conexion.execute('INSERT INTO usuarios (nombre, correo, password, id_rol) VALUES (?, ?, ?, ?)', [nombre, correo, escriptar, id_rol])
        
        return {
            mensaje: "usuario registrado correctamente",
            usuario: {
                nombre: nombre,
                correo: correo,
                password: escriptar
            },
            respuesta: respuesta,
        }
    }
}