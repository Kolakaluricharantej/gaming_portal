export const redisData = {};

export function saveRedisData(key, value) {
  redisData[key] = value;
}

export function getRedisData(key) {
  return redisData[key];
}