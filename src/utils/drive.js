// Động học Driving Base: khối "move steering" của SPIKE là ĐỘ LÁI (-100..100), KHÔNG phải góc quay.
// Bánh ngoài chạy đủ quãng đường, bánh trong chạy (1 - 2|s|/100) lần quãng đó.
export const WHEEL_TRACK_CM = 11.2;
export const WHEEL_ROTATION_CM = 17.6;

export function steeringMotion(steering, outerCm) {
  const s = Math.max(-100, Math.min(100, Number(steering) || 0));
  const ratio = Math.abs(s) / 100;
  return {
    centerCm: outerCm * (1 - ratio),
    turnDeg: (Math.sign(s) * outerCm * 2 * ratio * 180) / (WHEEL_TRACK_CM * Math.PI)
  };
}

// Quãng đường bánh ngoài theo đơn vị của khối
export function outerWheelCm(value, unit, speed) {
  const v = Number(value) || 0;
  if (unit === 'cm') return v;
  if (unit === 'in' || unit === 'inches') return v * 2.54;
  if (unit === 'degrees') return (v / 360) * WHEEL_ROTATION_CM;
  if (unit === 'seconds') return v * 0.43 * speed;
  return v * WHEEL_ROTATION_CM;
}

// Tham số khối để xoay TẠI CHỖ một góc deg (dương = sang phải): 90° = right: 100, 0.5 rotations
export function turnParams(deg) {
  const steering = deg < 0 ? -100 : 100;
  const a = Math.abs(deg);
  return {
    steering,
    steeringText: `${steering > 0 ? 'right' : 'left'}: ${steering}`,
    ...(a % 45 === 0 ? { value: a / 180, unit: 'rotations' } : { value: a * 2, unit: 'degrees' })
  };
}
