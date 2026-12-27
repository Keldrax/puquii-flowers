import { ChangeDetectorRef, Component, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Navbar } from '../../shared/navbar/navbar';
import { Footer } from '../../shared/footer/footer';
import { HowToOrder } from '../../components/home/how-to-order/how-to-order';
import { ProductCard } from '../../components/home/product-card/product-card';
import { CardStackCarousel } from '../../widgets/card-stack-carousel/card-stack-carousel';
import { CategoryFlowers } from '../../core/interfaces/categoryFlowers';
import { Flowers } from '../../core/interfaces/flowers';
import { FlowersDestacado } from '../../core/interfaces/flowersDestacado';
import { WhatsAppMensajes } from '../../core/constants/whatsapp-mensajes';
import { WhatsAppNumero } from '../../core/constants/whatsapp-numero';
import { FlowersService } from '../../core/services/flowers.service';

@Component({
  imports: [
    Navbar,
    Footer,
    HowToOrder,
    ProductCard,
    CardStackCarousel,
  ],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly flowersService = inject(FlowersService);
  private readonly cdr = inject(ChangeDetectorRef);

  cargando = false;
  error: string | null = null;
  flower: Flowers[] = [];
  flowerDestacados: FlowersDestacado[] = [];

  readonly categorias = signal<CategoryFlowers[]>([]);
  readonly arreglos = signal<Flowers[]>([]);
  readonly ramosDestacados = signal<any[]>([]);
  readonly telefonoWhatsApp = '51944699603';

  async ngOnInit(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.cargando = true;
    this.error = null;

    try {
      const [flores, cats, destacados] = await Promise.all([
        this.flowersService.obtenerFlowers(),
        this.flowersService.obtenerCategoryFlowers(),
        this.flowersService.obtenerFlowersDestacadas(),
      ]);

      this.flower = flores;
      this.flowerDestacados = destacados;
      this.categorias.set(cats);
      this.arreglos.set(flores);
      this.ramosDestacados.set(destacados);

      this.cdr.markForCheck();
    } catch (err) {
      this.error =
        err instanceof Error ? err.message : 'Error al cargar los arreglos desde Supabase';
      console.error(err);
    } finally {
      this.cargando = false;
    }
  }

  verDetalles(arreglo: Flowers): void {
    console.log('Detalles de:', arreglo);
  }

  exploreCatalogo(event: Event): void {
    event.preventDefault();
    if (!isPlatformBrowser(this.platformId)) return;

    const seccion = document.getElementById('catalogo');
    if (seccion) {
      seccion.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  pedirPersonalizado(): void {
    const url = WhatsAppMensajes.crearUrl(
      WhatsAppNumero.NUMERO_Primary,
      WhatsAppMensajes.PEDIDO_PERSONALIZADO
    );
    if (isPlatformBrowser(this.platformId)) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  }
}