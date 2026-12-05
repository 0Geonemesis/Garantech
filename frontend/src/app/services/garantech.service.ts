import { Injectable } from '@angular/core';

export type TipoActivo = 'Criptomoneda' | 'Cuenta YouTube/TikTok' | 'Dominio Web' | 'Licencia / NFT';
export type EstadoActivo = 'Disponible' | 'En Garantía' | 'Liquidado';
export type EstadoPrestamo = 'Vigente' | 'En Mora' | 'Pagado' | 'Ejecutado';

export interface ActivoVirtual {
    id: number;
    cliente: string;
    dni: string;
    tipo: TipoActivo;
    descripcion: string;
    valorMercado: number;
    porcentajeLtv: number;
    montoPrestable: number;
    estado: EstadoActivo;
    fechaTasacion: string;
}

export interface Prestamo {
    id: number;
    activoId: number;
    cliente: string;
    activoDescripcion: string;
    montoPrestado: number;
    tasaInteres: number;
    plazoMeses: number;
    cuotaMensual: number;
    cuotasPagadas: number;
    estado: EstadoPrestamo;
    fechaInicio: string;
}

@Injectable({
    providedIn: 'root'
})
export class GarantechService {
    private readonly KEY_ACTIVOS = 'garantech_activos_v1';
    private readonly KEY_PRESTAMOS = 'garantech_prestamos_v1';

    readonly reglasLtv: Record<TipoActivo, number> = {
        'Criptomoneda': 70,
        'Cuenta YouTube/TikTok': 50,
        'Dominio Web': 60,
        'Licencia / NFT': 40
    };

    activos: ActivoVirtual[] = [];
    prestamos: Prestamo[] = [];

    constructor() {
        this.cargarDatos();
    }

    private cargarDatos(): void {
        const activosGuardados = localStorage.getItem(this.KEY_ACTIVOS);
        const prestamosGuardados = localStorage.getItem(this.KEY_PRESTAMOS);

        if (activosGuardados && prestamosGuardados) {
            this.activos = JSON.parse(activosGuardados);
            this.prestamos = JSON.parse(prestamosGuardados);
        } else {
            this.inicializarDatosDemo();
        }
    }

    private guardarDatos(): void {
        localStorage.setItem(this.KEY_ACTIVOS, JSON.stringify(this.activos));
        localStorage.setItem(this.KEY_PRESTAMOS, JSON.stringify(this.prestamos));
    }

    private inicializarDatosDemo(): void {
        this.activos = [
            {
                id: 1,
                cliente: 'Carlos Mendoza',
                dni: '72458910',
                tipo: 'Criptomoneda',
                descripcion: '0.15 BTC en billetera custodia',
                valorMercado: 12000,
                porcentajeLtv: 70,
                montoPrestable: 8400,
                estado: 'En Garantía',
                fechaTasacion: '2026-11-20'
            },
            {
                id: 2,
                cliente: 'Lucía Fernández',
                dni: '48129033',
                tipo: 'Cuenta YouTube/TikTok',
                descripcion: 'Canal YouTube TechPerú (120k subs)',
                valorMercado: 5000,
                porcentajeLtv: 50,
                montoPrestable: 2500,
                estado: 'Disponible',
                fechaTasacion: '2026-11-28'
            },
            {
                id: 3,
                cliente: 'Jorge Salazar',
                dni: '41908211',
                tipo: 'Dominio Web',
                descripcion: 'Dominio premium fintechlima.com',
                valorMercado: 3000,
                porcentajeLtv: 60,
                montoPrestable: 1800,
                estado: 'Liquidado',
                fechaTasacion: '2026-10-15'
            }
        ];

        this.prestamos = [
            {
                id: 101,
                activoId: 1,
                cliente: 'Carlos Mendoza',
                activoDescripcion: '0.15 BTC en billetera custodia',
                montoPrestado: 6000,
                tasaInteres: 2.5,
                plazoMeses: 12,
                cuotaMensual: 650,
                cuotasPagadas: 3,
                estado: 'Vigente',
                fechaInicio: '2026-11-21'
            },
            {
                id: 102,
                activoId: 3,
                cliente: 'Jorge Salazar',
                activoDescripcion: 'Dominio premium fintechlima.com',
                montoPrestado: 1500,
                tasaInteres: 3.0,
                plazoMeses: 6,
                cuotaMensual: 295,
                cuotasPagadas: 1,
                estado: 'Ejecutado',
                fechaInicio: '2026-10-16'
            }
        ];

        this.guardarDatos();
    }

    calcularTasacion(tipo: TipoActivo, valorMercado: number): { ltv: number; montoPrestable: number } {
        const ltv = this.reglasLtv[tipo];
        const montoPrestable = Number(((valorMercado * ltv) / 100).toFixed(2));
        return { ltv, montoPrestable };
    }

    registrarActivo(cliente: string, dni: string, tipo: TipoActivo, descripcion: string, valorMercado: number): void {
        const { ltv, montoPrestable } = this.calcularTasacion(tipo, valorMercado);
        const nuevoId = this.activos.length > 0 ? Math.max(...this.activos.map(a => a.id)) + 1 : 1;

        this.activos.unshift({
            id: nuevoId,
            cliente,
            dni,
            tipo,
            descripcion,
            valorMercado,
            porcentajeLtv: ltv,
            montoPrestable,
            estado: 'Disponible',
            fechaTasacion: new Date().toISOString().split('T')[0]
        });
        this.guardarDatos();
    }

    otorgarPrestamo(activoId: number, montoPrestado: number, tasaInteres: number, plazoMeses: number): boolean {
        const activo = this.activos.find(a => a.id === activoId && a.estado === 'Disponible');
        if (!activo || montoPrestado > activo.montoPrestable || montoPrestado <= 0) {
            return false;
        }

        const interesTotal = montoPrestado * (tasaInteres / 100) * plazoMeses;
        const cuotaMensual = Number(((montoPrestado + interesTotal) / plazoMeses).toFixed(2));
        const nuevoId = this.prestamos.length > 0 ? Math.max(...this.prestamos.map(p => p.id)) + 1 : 101;

        activo.estado = 'En Garantía';
        this.prestamos.unshift({
            id: nuevoId,
            activoId: activo.id,
            cliente: activo.cliente,
            activoDescripcion: activo.descripcion,
            montoPrestado,
            tasaInteres,
            plazoMeses,
            cuotaMensual,
            cuotasPagadas: 0,
            estado: 'Vigente',
            fechaInicio: new Date().toISOString().split('T')[0]
        });

        this.guardarDatos();
        return true;
    }

    registrarPagoCuota(prestamoId: number): void {
        const prestamo = this.prestamos.find(p => p.id === prestamoId);
        if (!prestamo || prestamo.estado === 'Pagado' || prestamo.estado === 'Ejecutado') return;

        prestamo.cuotasPagadas += 1;
        if (prestamo.cuotasPagadas >= prestamo.plazoMeses) {
            prestamo.estado = 'Pagado';
            const activo = this.activos.find(a => a.id === prestamo.activoId);
            if (activo) activo.estado = 'Disponible';
        } else if (prestamo.estado === 'En Mora') {
            prestamo.estado = 'Vigente';
        }
        this.guardarDatos();
    }

    marcarMora(prestamoId: number): void {
        const prestamo = this.prestamos.find(p => p.id === prestamoId);
        if (prestamo && prestamo.estado === 'Vigente') {
            prestamo.estado = 'En Mora';
            this.guardarDatos();
        }
    }

    ejecutarGarantia(prestamoId: number): void {
        const prestamo = this.prestamos.find(p => p.id === prestamoId);
        if (!prestamo || prestamo.estado === 'Pagado' || prestamo.estado === 'Ejecutado') return;

        prestamo.estado = 'Ejecutado';
        const activo = this.activos.find(a => a.id === prestamo.activoId);
        if (activo) activo.estado = 'Liquidado';
        this.guardarDatos();
    }

    getResumen() {
        return {
            totalActivos: this.activos.length,
            prestamosVigentes: this.prestamos.filter(p => p.estado === 'Vigente' || p.estado === 'En Mora').length,
            garantiasEjecutadas: this.prestamos.filter(p => p.estado === 'Ejecutado').length,
            capitalColocado: this.prestamos
                .filter(p => p.estado === 'Vigente' || p.estado === 'En Mora')
                .reduce((acc, p) => acc + p.montoPrestado, 0)
        };
    }
}