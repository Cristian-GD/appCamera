import { Component } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

interface Foto {
  imageUrl: string;
  date: string;
  caption: string;
}

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  fotos: Foto[] = [];

  constructor() {
    this.cargarFotos();
  }

  private guardarFotos(): void {
    localStorage.setItem('fotos', JSON.stringify(this.fotos));
  }

  private cargarFotos(): void {
    const fotosGuardadas = localStorage.getItem('fotos');
    if (fotosGuardadas) {
      this.fotos = JSON.parse(fotosGuardadas);
    }
  }

  public async tomarFoto(): Promise<void> {
    try {
      const imagen = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera
      });

      if (imagen.dataUrl) {
        const nuevaFoto: Foto = {
          imageUrl: imagen.dataUrl,
          date: new Date().toLocaleString(),
          caption: 'Sin descripcion'
        };
        this.fotos.unshift(nuevaFoto);
        this.guardarFotos();
      }
    } catch (error) {
      console.error('Error al acceder a la camara:', error);
    }
  }

  public eliminarFoto(indice: number): void {
    this.fotos.splice(indice, 1);
    this.guardarFotos();
  }

  public editarCaption(indice: number): void {
    const nuevoCaption = prompt('Ingrese una descripcion para la foto:', this.fotos[indice].caption);
    if (nuevoCaption !== null && nuevoCaption.trim() !== '') {
      this.fotos[indice].caption = nuevoCaption;
      this.guardarFotos();
    }
  }
}