import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GarantechService, TipoActivo } from './services/garantech.service';

export type VistaModulo = 'dashboard' | 'tasacion' | 'prestamos' | 'cobranza';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  estaAutenticado = false;
  correo = '';
  clave = '';
  errorLogin = '';
  intentosFallidos = 0;
  cuentaBloqueada = false;
  usuarioActivo = 'Operador Back-Office';

  vistaActual: VistaModulo = 'dashboard';

  // Módulo de Tasación de Activos Virtuales
  tiposActivo: TipoActivo[] = [
    'Criptomoneda',
    'Cuenta YouTube/TikTok',
    'Dominio Web',
    'Licencia / NFT'
  ];
  nuevoCliente = '';
  nuevoDni = '';
  nuevoTipo: TipoActivo = 'Criptomoneda';
  nuevaDescripcion = '';
  nuevoValorMercado: number | null = null;
  mensajeTasacion = '';
  errorTasacion = '';
  filtroEstadoActivo = 'Todos';

  get simulacionTasacion() {
    const valor = Number(this.nuevoValorMercado) || 0;
    return this.garantech.calcularTasacion(this.nuevoTipo, valor);
  }

  get activosFiltrados() {
    if (this.filtroEstadoActivo === 'Todos') {
      return this.garantech.activos;
    }
    return this.garantech.activos.filter(a => a.estado === this.filtroEstadoActivo);
  }

  guardarTasacion(): void {
    this.errorTasacion = '';
    this.mensajeTasacion = '';

    const dniLimpio = this.nuevoDni.trim();
    const valor = Number(this.nuevoValorMercado);

    if (!this.nuevoCliente.trim() || !this.nuevaDescripcion.trim()) {
      this.errorTasacion = 'Completa el nombre del cliente y la descripción del activo.';
      return;
    }

    if (!/^\d{8}$/.test(dniLimpio)) {
      this.errorTasacion = 'El DNI debe contener exactamente 8 dígitos numéricos.';
      return;
    }

    if (!valor || valor <= 0) {
      this.errorTasacion = 'Ingresa un valor de mercado mayor a 0 USD.';
      return;
    }

    this.garantech.registrarActivo(
      this.nuevoCliente.trim(),
      dniLimpio,
      this.nuevoTipo,
      this.nuevaDescripcion.trim(),
      valor
    );

    this.mensajeTasacion = `Activo de ${this.nuevoCliente.trim()} tasado y registrado correctamente.`;
    this.nuevoCliente = '';
    this.nuevoDni = '';
    this.nuevoTipo = 'Criptomoneda';
    this.nuevaDescripcion = '';
    this.nuevoValorMercado = null;
  }

  // Módulo de Originación de Préstamos
  activoSeleccionadoId: number | null = null;
  montoSolicitado: number | null = null;
  tasaInteresMensual = 2.5;
  plazoMeses = 12;
  plazosDisponibles = [3, 6, 12, 18, 24];
  mensajePrestamo = '';
  errorPrestamo = '';

  get activosDisponibles() {
    return this.garantech.activos.filter(a => a.estado === 'Disponible');
  }

  get activoSeleccionado() {
    if (this.activoSeleccionadoId === null) return null;
    return this.activosDisponibles.find(a => a.id === Number(this.activoSeleccionadoId)) || null;
  }

  get simulacionPrestamo() {
    const monto = Number(this.montoSolicitado) || 0;
    const tasa = Number(this.tasaInteresMensual) || 0;
    const plazo = Number(this.plazoMeses) || 1;

    const interesTotal = Number((monto * (tasa / 100) * plazo).toFixed(2));
    const totalPagar = Number((monto + interesTotal).toFixed(2));
    const cuotaMensual = Number((totalPagar / plazo).toFixed(2));

    return { interesTotal, totalPagar, cuotaMensual };
  }

  emitirPrestamo(): void {
    this.errorPrestamo = '';
    this.mensajePrestamo = '';

    const activo = this.activoSeleccionado;
    const monto = Number(this.montoSolicitado);
    const tasa = Number(this.tasaInteresMensual);
    const plazo = Number(this.plazoMeses);

    if (!activo) {
      this.errorPrestamo = 'Selecciona un activo virtual disponible como garantía.';
      return;
    }

    if (!monto || monto <= 0) {
      this.errorPrestamo = 'Ingresa un monto a prestar mayor a 0 USD.';
      return;
    }

    if (monto > activo.montoPrestable) {
      this.errorPrestamo = `El monto excede el límite prestable de este activo ($${activo.montoPrestable} USD).`;
      return;
    }

    if (tasa <= 0 || plazo <= 0) {
      this.errorPrestamo = 'La tasa de interés y el plazo deben ser mayores a 0.';
      return;
    }

    const exito = this.garantech.otorgarPrestamo(activo.id, monto, tasa, plazo);

    if (exito) {
      this.mensajePrestamo = `Préstamo aprobado para ${activo.cliente}. El activo #${activo.id} pasó a estado "En Garantía".`;
      this.activoSeleccionadoId = null;
      this.montoSolicitado = null;
      this.tasaInteresMensual = 2.5;
      this.plazoMeses = 12;
    } else {
      this.errorPrestamo = 'No se pudo procesar el préstamo. Verifica el estado del activo.';
    }
  }

  // Módulo de Cobranza y Ejecución de Garantías
  filtroEstadoPrestamo = 'Todos';
  mensajeCobranza = '';
  tipoMensajeCobranza: 'success' | 'warning' | 'danger' = 'success';
  confirmacionEjecucionId: number | null = null;

  get prestamosFiltrados() {
    if (this.filtroEstadoPrestamo === 'Todos') {
      return this.garantech.prestamos;
    }
    return this.garantech.prestamos.filter(p => p.estado === this.filtroEstadoPrestamo);
  }

  get resumenCobranza() {
    return {
      vigentes: this.garantech.prestamos.filter(p => p.estado === 'Vigente').length,
      enMora: this.garantech.prestamos.filter(p => p.estado === 'En Mora').length,
      pagados: this.garantech.prestamos.filter(p => p.estado === 'Pagado').length,
      ejecutados: this.garantech.prestamos.filter(p => p.estado === 'Ejecutado').length
    };
  }

  progresoPorcentaje(pagadas: number, total: number): number {
    if (!total) return 0;
    return Math.min(100, Math.round((pagadas / total) * 100));
  }

  cobrarCuota(prestamoId: number, cliente: string): void {
    this.confirmacionEjecucionId = null;
    this.garantech.registrarPagoCuota(prestamoId);
    const actualizado = this.garantech.prestamos.find(p => p.id === prestamoId);

    this.tipoMensajeCobranza = 'success';
    if (actualizado?.estado === 'Pagado') {
      this.mensajeCobranza = `Préstamo #${prestamoId} de ${cliente} liquidado al 100%. La garantía virtual fue liberada.`;
    } else {
      this.mensajeCobranza = `Pago registrado en el contrato #${prestamoId} (${cliente}).`;
    }
  }

  reportarMora(prestamoId: number, cliente: string): void {
    this.confirmacionEjecucionId = null;
    this.garantech.marcarMora(prestamoId);
    this.tipoMensajeCobranza = 'warning';
    this.mensajeCobranza = `El contrato #${prestamoId} de ${cliente} fue marcado en estado "En Mora".`;
  }

  solicitarEjecucion(prestamoId: number): void {
    this.confirmacionEjecucionId = prestamoId;
  }

  cancelarEjecucion(): void {
    this.confirmacionEjecucionId = null;
  }

  confirmarEjecucion(prestamoId: number, cliente: string): void {
    this.garantech.ejecutarGarantia(prestamoId);
    this.confirmacionEjecucionId = null;
    this.tipoMensajeCobranza = 'danger';
    this.mensajeCobranza = `Garantía ejecutada para el contrato #${prestamoId} (${cliente}). El activo pasó a estado "Liquidado".`;
  }

  constructor(public garantech: GarantechService) { }

  iniciarSesion(): void {
    if (this.cuentaBloqueada) {
      this.errorLogin = 'Acceso bloqueado temporalmente por múltiples intentos fallidos.';
      return;
    }

    const correoValido = 'admin@garantech.pe';
    const claveValida = 'GaranT3ch#2026!';

    if (this.correo.trim() === correoValido && this.clave === claveValida) {
      this.estaAutenticado = true;
      this.errorLogin = '';
      this.intentosFallidos = 0;
      this.vistaActual = 'dashboard';
    } else {
      this.intentosFallidos += 1;
      if (this.intentosFallidos >= 3) {
        this.cuentaBloqueada = true;
        this.errorLogin = 'Cuenta bloqueada por 3 intentos fallidos. Contacte al administrador.';
      } else {
        const restantes = 3 - this.intentosFallidos;
        this.errorLogin = `Credenciales incorrectas. Te quedan ${restantes} intento(s).`;
      }
    }
  }

  cerrarSesion(): void {
    this.estaAutenticado = false;
    this.correo = '';
    this.clave = '';
    this.vistaActual = 'dashboard';
  }

  cambiarVista(vista: VistaModulo): void {
    this.vistaActual = vista;
  }

  get resumen() {
    return this.garantech.getResumen();
  }
}