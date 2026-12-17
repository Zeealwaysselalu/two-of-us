export type AlbumPhoto = {
  id: string
  src: string
  uploader: string
  caption: string
  time: string
  sizeMb: number
  mine: boolean
}

export const SEED_ALBUM_PHOTOS: AlbumPhoto[] = [
  {
    id: 'p1',
    src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=720&q=85',
    uploader: 'Anisa Putri',
    caption: 'Sesi foto bareng setelah akad nikah!',
    time: '10.24 WIB',
    sizeMb: 4.2,
    mine: false,
  },
  {
    id: 'p2',
    src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=720&q=85',
    uploader: 'Dimas & Tim Kantor',
    caption: 'Selamat menempuh hidup baru!',
    time: '11.15 WIB',
    sizeMb: 3.8,
    mine: false,
  },
  {
    id: 'p3',
    src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=720&q=85',
    uploader: 'Keluarga Ibu Sinta',
    caption: 'Detail dekorasi meja resepsi.',
    time: '11.42 WIB',
    sizeMb: 4.5,
    mine: false,
  },
  {
    id: 'p4',
    src: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=720&q=85',
    uploader: 'Rina Kusuma',
    caption: 'Momen tukar cincin dari baris depan.',
    time: '09.50 WIB',
    sizeMb: 3.6,
    mine: false,
  },
  {
    id: 'p5',
    src: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=720&q=85',
    uploader: 'Farhan & Dita',
    caption: 'Cahaya sore di taman Plataran.',
    time: '12.30 WIB',
    sizeMb: 4.1,
    mine: false,
  },
  {
    id: 'p6',
    src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=720&q=85',
    uploader: 'Sahabat SMA 08',
    caption: 'Kompak terus kalian berdua!',
    time: '13.05 WIB',
    sizeMb: 3.8,
    mine: false,
  },
]
