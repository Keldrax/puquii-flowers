import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  effect,
  ElementRef,
  inject,
  input,
  PLATFORM_ID,
  viewChild,
} from '@angular/core';
import { register } from 'swiper/element/bundle';
import { FlowersDestacado } from '../../core/interfaces/flowersDestacado';
import { WhatsAppMensajes } from '../../core/constants/whatsapp-mensajes';
import { WhatsAppNumero } from '../../core/constants/whatsapp-numero';

@Component({
  selector: 'app-card-stack-carousel',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './card-stack-carousel.html',
  styleUrl: './card-stack-carousel.scss',
})
export class CardStackCarousel {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly cardsSwiperRef = viewChild<ElementRef>('cardsSwiper');
  readonly ramos = input<FlowersDestacado[]>([]);
  private swiperInitialized = false;
  getFLowerDestacados: FlowersDestacado[] = [];
  viewDestacados: boolean = false;
  detalleAbierto: string | null = null;
  constructor() {
    if (this.isBrowser) {
      register();
    }

    effect(() => {
      const lista = this.ramos();

      if (lista.length > 0) {
        this.viewDestacados = true;
      }
      this.getFLowerDestacados = this.ramos();
      this.initSwiperIfReady();
    });
  }

  private initSwiperIfReady(): void {
    if (!this.isBrowser || this.swiperInitialized) {
      return;
    }

    const swiperEl = this.cardsSwiperRef()?.nativeElement as any;
    if (!swiperEl) {
      return;
    }

    Object.assign(swiperEl, {
      effect: 'cards',
      grabCursor: true,
      cardsEffect: {
        perSlideOffset: 8,
        perSlideRotate: 2,
        slideShadows: true,
      },
    });

    swiperEl.initialize();
    this.swiperInitialized = true;
  }
  toggleDetalle(idOrTitle: string): void {
    this.detalleAbierto = this.detalleAbierto === idOrTitle ? null : idOrTitle;
  }
  obtenerLineasDescripcion(descripcion?: string | null): string[] {
    if (!descripcion?.trim()) {
      return [];
    }

    return descripcion
      .split(/\r?\n/)
      .map((linea) => linea.trim())
      .filter((linea) => linea.length > 0);
  }
  comprarPorWhatsapp(
    item: { title: string; description?: string | null; price: number },
    event: Event
  ): void {
    event.stopPropagation();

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