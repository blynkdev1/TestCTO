export function generateParticlePositions(count: number, spread: number): Float32Array {
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * spread; // x
    positions[i + 1] = (Math.random() - 0.5) * spread; // y
    positions[i + 2] = (Math.random() - 0.5) * spread; // z
  }

  return positions;
}
