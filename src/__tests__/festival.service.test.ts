import { describe, it, expect } from 'vitest';
import { FestivalService } from '../services/festival.service';
import { FestivalDay, ShowStatus, type Artist } from '../models';

const mockArtists: Artist[] = [
  {
    id: '1',
    name: 'Los Vásquez',
    day: FestivalDay.JUEVES,
    time: '19:00',
    status: ShowStatus.PROGRAMADO,
    isFeatured: false,
    imageUrl: '/images/artistas/los-vasquez.png',
  },
  {
    id: '3',
    name: 'Myriam Hernández',
    day: FestivalDay.JUEVES,
    time: '22:00',
    status: ShowStatus.PROGRAMADO,
    isFeatured: true,
    imageUrl: '/images/artistas/myriam-hernandez.jpg',
  },
  {
    id: '4',
    name: 'Los Bunkers',
    day: FestivalDay.VIERNES,
    time: '19:00',
    status: ShowStatus.PROGRAMADO,
    isFeatured: false,
    imageUrl: '/images/artistas/los-bunkers.png',
  },
];

describe('FestivalService', () => {
  describe('groupArtistsByDay', () => {
    it('debe agrupar los artistas por su día del festival correctamente en O(N)', () => {
      const groupedMap = FestivalService.groupArtistsByDay(mockArtists);

      const jueves = groupedMap.get(FestivalDay.JUEVES);
      const viernes = groupedMap.get(FestivalDay.VIERNES);
      const sabado = groupedMap.get(FestivalDay.SABADO);

      expect(jueves).toHaveLength(2);
      expect(viernes).toHaveLength(1);
      expect(sabado).toHaveLength(0);
      expect(jueves?.[0].name).toBe('Los Vásquez');
    });
  });

  describe('getFeaturedArtist', () => {
    it('debe retornar el artista que tenga isFeatured: true', () => {
      const featured = FestivalService.getFeaturedArtist(mockArtists);
      expect(featured).not.toBeNull();
      expect(featured?.name).toBe('Myriam Hernández');
    });

    it('debe retornar el primer artista si ninguno tiene isFeatured: true', () => {
      const noFeatured = mockArtists.map((a) => ({ ...a, isFeatured: false }));
      const featured = FestivalService.getFeaturedArtist(noFeatured);
      expect(featured?.name).toBe('Los Vásquez');
    });

    it('debe retornar null si la lista de artistas está vacía', () => {
      expect(FestivalService.getFeaturedArtist([])).toBeNull();
    });
  });

  describe('submitReservation', () => {
    it('debe confirmar exitosamente la reserva con RUT y cantidad válidos', async () => {
      const promise = FestivalService.submitReservation({
        rut: '12.345.678-9',
        cantidad: 2,
        artistId: '3',
      });

      // Adelantar timers asíncronos o aguardar
      const result = await promise;
      expect(result.success).toBe(true);
      expect(result.message).toContain('Reserva confirmada');
      expect(result.reservationId).toMatch(/^RSV-/);
    }, 10000);

    it('debe lanzar error si el RUT está vacío', async () => {
      await expect(
        FestivalService.submitReservation({ rut: '', cantidad: 2 }),
      ).rejects.toThrow('El RUT es obligatorio');
    }, 10000);

    it('debe lanzar error si la cantidad de entradas es menor a 1 o mayor a 9', async () => {
      await expect(
        FestivalService.submitReservation({ rut: '12.345.678-9', cantidad: 0 }),
      ).rejects.toThrow('La cantidad debe ser entre 1 y 9');

      await expect(
        FestivalService.submitReservation({ rut: '12.345.678-9', cantidad: 10 }),
      ).rejects.toThrow('La cantidad debe ser entre 1 y 9');
    }, 10000);
  });
});
