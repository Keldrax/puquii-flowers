import { Component, inject, PLATFORM_ID } from '@angular/core';
import { WhatsAppMensajes } from '../../core/constants/whatsapp-mensajes';
import { WhatsAppNumero } from '../../core/constants/whatsapp-numero';
import { isPlatformBrowser } from '@angular/common';

@Component({
  imports: [],
  selector: 'app-footer',
  styleUrl: './footer.scss',
  templateUrl: './footer.html',
})
export class Footer {
  private readonly platformId = inject(PLATFORM_ID);

  contactoPrimario(): void {
    const url = WhatsAppMensajes.crearUrl(
      WhatsAppNumero.NUMERO_Primary,
      WhatsAppMensajes.INFO_GENERAL
    );
    if (isPlatformBrowser(this.platformId)) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  }
  contactoSecundario(): void {
    const url = WhatsAppMensajes.crearUrl(
      WhatsAppNumero.NUMERO_Secondary,
      WhatsAppMensajes.INFO_GENERAL
    );
    if (isPlatformBrowser(this.platformId)) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  }
}
