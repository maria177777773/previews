const terms = 'https://prokat-stolitsa.ru/usloviya/#delivery';
const ulex = 'https://www.ulex.info/gruzoperevozki-moskva/price#page=1';

export const deliveryRates = {
  status: 'example',
  source: terms,
  freeFrom: 350000,
  maxRoadKm: 200,
  vehicles: [
    { name: 'Грузовая', base: 8000, perKm: 75 },
    { name: 'С гидробортом', base: 30000, perKm: 150 },
    { name: 'Фура до 10 т', base: 45000, perKm: 200 },
    { name: 'Фура от 10 до 15 т', base: 50000, perKm: 225 },
  ],
  // Примеры кузовов из открытых прайсов. Вместимость транспорта проката требует подтверждения.
  volumes: [
    { max: 9, vehicle: 0, source: ulex },
    { max: 18, vehicle: 1, source: 'https://cargo-avto.ru/upload/documents/kommercheskoe-predlozhenie-avto-trans-gruzoperevozki.pdf#page=5' },
    { max: 36, vehicle: 2, source: ulex },
    { max: 50, vehicle: 3, source: 'https://polartrans.ru/files/vehicletype_ru.pdf#page=2' },
  ],
  // null значит, что открытого тарифа нет и доплату нужно согласовать.
  stairsPerFloor: null,
  lift: null,
  timedDelivery: null,
  nightDelivery: null,
};
