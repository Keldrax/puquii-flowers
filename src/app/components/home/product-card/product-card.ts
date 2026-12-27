import { CommonModule } from '@angular/common';
import { Component, OnInit, computed, inject, input, output, signal } from '@angular/core';
import { CategoryFlowers } from '../../../core/interfaces/categoryFlowers';
import { Flowers } from '../../../core/interfaces/flowers';
import { FlowersService } from '../../../core/services/flowers.service';
import { WhatsAppMensajes } from '../../../core/constants/whatsapp-mensajes';
import { WhatsAppNumero } from '../../../core/constants/whatsapp-numero';

export interface FiltroCategoria {
  key: string;
  label: string;
}

@Component({
  selector: 'app-product-card',
  imports: [CommonModule],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})
export class ProductCard implements OnInit {
  private readonly flowersService = inject(FlowersService);

  readonly arreglos = input.required<Flowers[]>();
  readonly telefonoWhatsApp = input<string>('51944699603');
  readonly moneda = input<string>('S/ ');
  readonly tamanoPagina = input<number>(6);

  readonly detallesClick = output<Flowers>();
  readonly categoriaChange = output<string>();

  readonly categoriasBd = signal<CategoryFlowers[]>([]);
  readonly categoriaActiva = signal<string>('todos');
  readonly paginaActual = signal<number>(1);

  detalleAbierto: number | null = null;

  async ngOnInit(): Promise<void> {
    try {
      const data = await this.flowersService.obtenerCategoryFlowers();
      this.categoriasBd.set(data);
    } catch (error) {
      console.error('Error cargando categorías:', error);
    }
  }

  readonly filtros = computed<FiltroCategoria[]>(() => {
    const total = this.arreglos().length;
    const botonTodos: FiltroCategoria = { key: 'todos', label: `Todos (${total})` };

    const categoriasUnicas = Array.from(
      new Set(
        this.categoriasBd()
          .map((item) => item.category?.trim())
          .filter((cat): cat is string => Boolean(cat))
      )
    ).map((cat) => ({
      key: cat,
      label: cat,
    }));

    return [botonTodos, ...categoriasUnicas];
  });

  readonly arreglosFiltrados = computed(() => {
    const filtro = this.categoriaActiva().trim().toLowerCase();
    const lista = this.arreglos();

    if (filtro === 'todos') {
      return lista;
    }

    return lista.filter(
      (item) => (item.category ?? '').trim().toLowerCase() === filtro
    );
  });

  readonly totalPaginas = computed(() => {
    const total = this.arreglosFiltrados().length;
    const porPagina = Math.max(1, this.tamanoPagina());
    return Math.max(1, Math.ceil(total / porPagina));
  });

  readonly paginas = computed<number[]>(() => {
    return Array.from({ length: this.totalPaginas() }, (_, i) => i + 1);
  });

  readonly arreglosPaginados = computed(() => {
    const porPagina = Math.max(1, this.tamanoPagina());
    const paginaSegura = Math.min(Math.max(1, this.paginaActual()), this.totalPaginas());
    const inicio = (paginaSegura - 1) * porPagina;
    return this.arreglosFiltrados().slice(inicio, inicio + porPagina);
  });
  toggleDetalle(index: number): void {
    this.detalleAbierto = this.detalleAbierto === index ? null : index;
  }

  obtenerLineasDescripcion(descripcion?: string): string[] {
    if (!descripcion?.trim()) {
      return [];
    }
    return descripcion
      .split(/\r?\n/)
      .map((linea) => linea.trim())
      .filter((linea) => linea.length > 0);
  }

  seleccionarCategoria(categoria: string): void {
    this.categoriaActiva.set(categoria);
    this.paginaActual.set(1);
    this.detalleAbierto = null;
    this.categoriaChange.emit(categoria);
  }

  irAPagina(pagina: number): void {
    if (pagina < 1 || pagina > this.totalPaginas()) {
      return;
    }
    this.paginaActual.set(pagina);
    this.detalleAbierto = null;
  }

  paginaAnterior(): void {
    this.irAPagina(this.paginaActual() - 1);
  }

  paginaSiguiente(): void {
    this.irAPagina(this.paginaActual() + 1);
  }

  formatearPrecio(precio: number | string): string {
    const numero = Number(precio);
    if (Number.isNaN(numero)) {
      return String(precio);
    }
    return numero.toFixed(2);
  }

  obtenerUrlWhatsApp(item: Flowers): void {
    const precioFormateado = this.formatearPrecio(item.price);
    const url = WhatsAppMensajes.crearUrl(
      WhatsAppNumero.NUMERO_Primary,
      WhatsAppMensajes.porArreglo(
        item.title,
        item.description ?? '',
        item.price
      )
    );

    window.open(url, '_blank', 'noopener,noreferrer');
  }

}