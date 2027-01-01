import { deliveryRates as rates } from './tarify-dostavki.mjs';

export function estimateDelivery(rental, { zone, km, volume, floor, access, time }) {
  const kmValue = zone === 'outside' ? km : 0;
  if (kmValue === null || (zone === 'outside' && kmValue < 0.1)) {
    return { state: 'distance', message: 'Укажите расстояние от МКАД по дороге.' };
  }
  if (kmValue > rates.maxRoadKm) {
    return { state: 'manual', message: 'Для маршрута дальше 200 км нужен отдельный расчёт.' };
  }
  if (volume === null || volume <= 0) {
    return { state: 'volume', message: 'Укажите общий объём груза.' };
  }
  const band = rates.volumes.find(({ max }) => volume <= max);
  if (!band) {
    return { state: 'manual', message: 'Для такого объёма нужен отдельный подбор транспорта.' };
  }
  if (!Number.isInteger(floor) || floor < 1) {
    return { state: 'floor', message: 'Укажите этаж разгрузки.' };
  }

  const vehicle = rates.vehicles[band.vehicle];
  const needsLift = floor > 1 && access === 'lift';
  const needsStairs = floor > 1 && access === 'stairs';
  const floorCharge = needsLift ? rates.lift : needsStairs && rates.stairsPerFloor === null
    ? null : needsStairs ? (floor - 1) * rates.stairsPerFloor : 0;
  const timeCharge = time === 'night' ? rates.nightDelivery : time === 'timed' ? rates.timedDelivery : 0;
  const transport = rental >= rates.freeFrom ? 0 : Math.round(vehicle.base + kmValue * vehicle.perKm);
  const extras = [
    { name: needsLift ? 'Подъём на лифте' : 'Подъём по лестнице', amount: floorCharge },
    { name: time === 'night' ? 'Ночная доставка' : 'Подача к точному времени', amount: timeCharge },
  ].filter(({ amount }) => amount !== 0);

  return {
    state: 'ready',
    vehicle,
    transport,
    extras,
    minimum: transport + extras.reduce((sum, { amount }) => sum + (amount ?? 0), 0),
    pending: extras.some(({ amount }) => amount === null),
  };
}
