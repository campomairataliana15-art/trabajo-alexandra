import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { RolesService } from './roles.service';

@Controller('roles')
export class RolesController {
    constructor(private readonly rolesService: RolesService) { }

    @Get()
    listaRol() {
        return this.rolesService.listaRol();
    }

    @Get(':id')
    buscarRol(@Param('id') id: number) {
        return this.rolesService.buscarRol(id);
    }

    @Post()
    crearRol(@Body() datos: any) {
        return this.rolesService.crearRol(datos);
    }

    @Put(':id')
    actualizarRol(@Param('id') id: number, @Body() datos: any) {
        return this.rolesService.actualizarRol(id, datos);
    }

    @Delete(':id')
    eliminarRol(@Param('id') id: number) {
        return this.rolesService.eliminarRol(id);
    }
}
