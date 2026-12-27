import { isPlatformBrowser } from '@angular/common';
import {
  afterNextRender,
  Component,
  DestroyRef,
  inject,
  input,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { WhatsAppNumero } from '../../core/constants/whatsapp-numero';
import { WhatsAppMensajes } from '../../core/constants/whatsapp-mensajes';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  // Estado reactivo del scroll para cambiar el estilo del navbar
  readonly scrolled = signal(false);

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) return;

      const actualizarScroll = (): void => {
        this.scrolled.set(window.scrollY > 40);
      };

      actualizarScroll();
      window.addEventListener('scroll', actualizarScroll, { passive: true });

      this.destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', actualizarScroll);
      });
    });
  }

  // Construye el enlace directo hacia WhatsApp
  obtenerUrlWhatsApp(): void {
    const url = WhatsAppMensajes.crearUrl(
      WhatsAppNumero.NUMERO_Primary,
      WhatsAppMensajes.INFO_GENERAL
    );
    if (isPlatformBrowser(this.platformId)) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  }
}