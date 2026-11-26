import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { ProductosProveedoresService } from './productos-proveedores.service';

@Controller('productos-proveedores')
export class ProductosProveedoresController {
  constructor(private readonly prodProvService: ProductosProveedoresService) {}

  @Get()
  listar() {
    return this.prodProvService.listaProductoProveedor()
  }

  @Get(':id')
  buscar(@Param('id') id: number) {
    return this.prodProvService.buscarProductoProveedor(id)
  }

  @Post()
  crear(@Body() datos: any) {
    return this.prodProvService.crearProductoProveedor(datos)
  }

  @Put(':id')
  actualizar(@Param('id') id: number, @Body() datos: any) {
    return this.prodProvService.actualizarProductoProveedor(id, datos)
  }

  @Delete(':id')
  eliminar(@Param('id') id: number) {
    return this.prodProvService.eliminarProductoProveedor(id)
  }
}
