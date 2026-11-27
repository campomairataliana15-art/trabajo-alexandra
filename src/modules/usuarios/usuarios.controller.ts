import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';

@Controller('usuarios')
export class UsuariosController {
    constructor(private readonly usuariosService: UsuariosService) { }

    @Get()
    listaUsuario() {
        return this.usuariosService.listaUsuario();
    }

    @Get(':id')
    buscarUsuario(@Param('id') id: number) {
        return this.usuariosService.buscarUsuario(id);
    }

    @Post()
    crearUsuario(@Body() datos: any) {
        return this.usuariosService.crearUsuario(datos);
    }

    @Put(':id')
    actualizarUsuario(@Param('id') id: number, @Body() datos: any) {
        return this.usuariosService.actualizarUsuario(id, datos);
    }

    @Delete(':id')
    eliminarUsuario(@Param('id') id: number) {
        return this.usuariosService.eliminarUsuario(id);
    }
}