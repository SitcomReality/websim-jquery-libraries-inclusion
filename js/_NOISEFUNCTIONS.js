
function combinedNoise(x,y) {
	let valNoise1 = noise(x,y);
	let valNoise2 = noise(x + setting_generationNoiseLayer2DisplacementX, y + setting_generationNoiseLayer2DisplacementY, setting_generationNoiseLayer2Frequency, setting_generationNoiseLayer2Amplitude, setting_generationNoiseLayer2Octaves);
		
	valNoise1 = valNoise1 * setting_generationNoiseLayer1Strength;
	valNoise2 = valNoise2 * setting_generationNoiseLayer2Strength;
	
	let avgNoise = (valNoise1 + valNoise2) / 2;
	
	return avgNoise;
}




function noise(x, y, frequency = setting_generationNoiseLayer1Frequency, amplitude = setting_generationNoiseLayer1Amplitude, octaves = setting_generationNoiseLayer1Octaves, persistence = 0.5) {
    let total = 0;
    let frequencySum = 0;
    let amplitudeSum = 0;
    let maxAmplitude = 0;

    for (let i = 0; i < octaves; i++) {
        total += _noise(x * frequency, y * frequency) * amplitude;
        frequencySum += frequency;
        amplitudeSum += amplitude;
        maxAmplitude += 1;
        frequency *= 2;
        amplitude *= persistence;
    }

    return total / maxAmplitude;
}

function _noise(x, y) {
    const X = Math.floor(x) & 255;
    const Y = Math.floor(y) & 255;
    const xf = x - Math.floor(x);
    const yf = y - Math.floor(y);

    const u = fade(xf);
    const v = fade(yf);

    const A = p[X] + Y;
    const B = p[X + 1] + Y;

    const AA = p[A];
    const AB = p[B];
    const BA = p[A + 1];
    const BB = p[B + 1];

    return lerp(v, lerp(u, grad(p[AA], xf, yf),
                           grad(p[BA], xf - 1, yf)),
                   lerp(u, grad(p[AB], xf, yf - 1),
                           grad(p[BB], xf - 1, yf - 1)));
}

function fade(t) {
    return t * t * t * (t * (t * 6 - 15) + 10);
}

function lerp(t, a, b) {
    return a + t * (b - a);
}

function grad(hash, x, y) {
    const h = hash & 15;
    const u = h < 8 ? x : y;
    const v = h < 4 ? y : h === 12 || h === 14 ? x : 0;
    return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v);
}

const p = [];
for (let i = 0; i < 256; i++) {
    p.push(Math.floor(Math.random() * 256));
}

function midpointDisplacement(x, y, size = setting_generationMidpointDisplacementSize, roughness = setting_generationMidpointDisplacementRoughness) {
    // Ensure size is a power of 2
    size = Math.pow(2, Math.ceil(Math.log2(size)));

    // Create heightmap array
    const heightmap = new Array(size + 1);
    for (let i = 0; i < size + 1; i++) {
        heightmap[i] = new Array(size + 1).fill(0);
    }

    // Set initial corner values
    heightmap[0][0] = Math.random();
    heightmap[size][0] = Math.random();
    heightmap[0][size] = Math.random();
    heightmap[size][size] = Math.random();

    // Perform midpoint displacement algorithm
    divide(size, heightmap, roughness);

    // Interpolate height at (x, y) based on heightmap
    const normalizedX = x / size;
    const normalizedY = y / size;
    const height = bilinearInterpolation(normalizedX, normalizedY, heightmap);
    return height;
}

function divide(size, heightmap, roughness) {
    const half = size / 2;

    if (half < 1) return;

    // Diamond step
    for (let y = half; y < heightmap.length - 1; y += size) {
        for (let x = half; x < heightmap[y].length - 1; x += size) {
            const average = (heightmap[y - half][x - half] +
                heightmap[y - half][x + half] +
                heightmap[y + half][x - half] +
                heightmap[y + half][x + half]) / 4;

            heightmap[y][x] = average + (Math.random() * 2 - 1) * roughness;
        }
    }

    // Square step
    for (let y = 0; y < heightmap.length; y += half) {
        for (let x = (y + half) % size; x < heightmap[y].length; x += size) {
            const average = (
                heightmap[(y - half + size) % size][x] +
                heightmap[(y + half) % size][x] +
                heightmap[y][(x - half + size) % size] +
                heightmap[y][(x + half) % size]
            ) / 4;

            heightmap[y][x] = average + (Math.random() * 2 - 1) * roughness;
        }
    }

    divide(size / 2, heightmap, roughness);
}

function bilinearInterpolation(x, y, values) {
    const clampedX = Math.max(0, Math.min(1, x));
    const clampedY = Math.max(0, Math.min(1, y));

    const x0 = Math.floor(clampedX * (values.length - 1));
    const y0 = Math.floor(clampedY * (values[0].length - 1));
    const x1 = Math.min(x0 + 1, values.length - 1);
    const y1 = Math.min(y0 + 1, values[0].length - 1);

    const dx = clampedX * (values.length - 1) - x0;
    const dy = clampedY * (values[0].length - 1) - y0;
	
    const top = lerp(values[x0][y0], values[x1][y0], dx);
    const bottom = lerp(values[x0][y1], values[x1][y1], dx);

    return lerp(top, bottom, dy);
}