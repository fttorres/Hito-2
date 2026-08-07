import { describe, it, expect } from 'vitest';
import { createArtistCardElement } from '../components/ArtistCard';
import { createReservationFormElement } from '../components/ReservationForm';
import { FestivalDay, ShowStatus, type Artist } from '../models';

const mockArtist: Artist = {
  id: '5',
  name: 'Edo Caroe',
  day: FestivalDay.VIERNES,
  time: '20:30',
  status: ShowStatus.PROGRAMADO,
  imageUrl: '/images/artistas/edo-caroe.jpg',
};

describe('Componentes UI', () => {
  describe('createArtistCardElement', () => {
    it('debe generar un elemento HTML article válido con el nombre del artista', () => {
      const cardEl = createArtistCardElement(mockArtist);
      expect(cardEl.tagName).toBe('ARTICLE');
      expect(cardEl.getAttribute('data-id')).toBe('5');
      expect(cardEl.textContent).toContain('Edo Caroe');
      expect(cardEl.textContent).toContain('VIERNES');
    });
  });

  describe('createReservationFormElement', () => {
    it('debe instanciar el formulario de reserva con inputs para RUT y cantidad', () => {
      const formContainer = createReservationFormElement(mockArtist);
      const rutInput = formContainer.querySelector('#rut') as HTMLInputElement;
      const cantidadInput = formContainer.querySelector('#cantidad') as HTMLInputElement;
      const submitBtn = formContainer.querySelector('#btn-reservar');

      expect(rutInput).not.toBeNull();
      expect(cantidadInput).not.toBeNull();
      expect(submitBtn).not.toBeNull();
      expect(formContainer.textContent).toContain('Edo Caroe');
    });
  });
});
