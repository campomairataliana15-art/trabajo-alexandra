import { Controller, Post, Body } from '@nestjs/common';
import { AccesoService } from './acceso.service';

@Controller('acceso')
export class AccesoController {
    constructor(public accesoService: AccesoService) { }

    @Post('logeo')
    logeo(@Body() datos: any) {
        return this.accesoService.logeo(datos)
    }

    @Post('registro')
    registrar(@Body() datos: any) {
        return this.accesoService.registro(datos)
    }
}