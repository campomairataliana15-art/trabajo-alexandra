import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { ProveedoresService } from './proveedores.service';

@Controller('proveedores')
export class ProveedoresController {
    constructor(private readonly proveedoresService: ProveedoresService) { }

    @Get()
    listaProveedor() {
        return this.proveedoresService.listaProveedor()
    }

    @Get(':id')
    buscarProveedor(@Param('id') id: number) {
        return this.proveedoresService.buscarProveedor(id)
    }

    @Post()
    crearProveedor(@Body() datos: any) {
        return this.proveedoresService.crearProveedor(datos)
    }

    @Put(':id')
    actualizarProveedor(@Param('id') id: number, @Body() datos: any) {
        return this.proveedoresService.actualizarProveedor(id, datos)
    }

    @Delete(':id')
    eliminarProveedor(@Param('id') id: number) {
        return this.proveedoresService.eliminarProveedor(id)
    }
}
