import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { ProductosService } from './productos.service';

@Controller('productos')
export class ProductosController {
    constructor(private readonly productosService: ProductosService) { }

    @Get()
    listaProducto() {
        return this.productosService.listaProducto()
    }

    @Get(':id')
    buscarProducto(@Param('id') id: number) {
        return this.productosService.buscarProducto(id)
    }

    @Post()
    crearProducto(@Body() datos: any) {
        return this.productosService.crearProducto(datos)
    }

    @Put(':id')
    actualizarProducto(@Param('id') id: number, @Body() datos: any) {
        return this.productosService.actualizarProducto(id, datos)
    }

    @Delete(':id')
    eliminarProducto(@Param('id') id: number) {
        return this.productosService.eliminarProducto(id)
    }
}
