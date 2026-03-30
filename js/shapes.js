export const Shapes = {
  generateGrid(size, colors) {
    const cells = [];
    const layout = 'grid';
    // Choose which cell gets what color. We have count = colors.length
    // The grid is size x size.
    const totalCells = size * size;
    let positions = Array.from({length: totalCells}, (_, i) => i);
    positions.sort(() => Math.random() - 0.5);
    
    const selectedPositions = positions.slice(0, colors.length);
    
    for (let i = 0; i < colors.length; i++) {
      const pos = selectedPositions[i];
      const row = Math.floor(pos / size);
      const col = pos % size;
      cells.push({ x: col, y: row, color: colors[i] });
    }
    
    return { cells, layout, size };
  },

  generateTower(height, colors) {
    const cells = [];
    let positions = Array.from({length: height}, (_, i) => i);
    positions.sort(() => Math.random() - 0.5);
    const selectedPositions = positions.slice(0, colors.length);
    for (let i = 0; i < colors.length; i++) {
        cells.push({ x: 0, y: selectedPositions[i], color: colors[i] });
    }
    return { cells, layout: 'tower', size: height };
  },

  generateConstellation(count, colors) {
    const cells = [];
    for (let i = 0; i < colors.length; i++) {
        cells.push({ 
            x: Math.floor(Math.random() * 4), 
            y: Math.floor(Math.random() * 4), 
            color: colors[i] 
        }); 
    }
    return { cells, layout: 'constellation', size: 4 };
  },

  generateHex(rows, cols, colors) {
    const cells = [];
    let positions = Array.from({length: rows * cols}, (_, i) => i);
    positions.sort(() => Math.random() - 0.5);
    const selectedPositions = positions.slice(0, colors.length);
    for (let i = 0; i < colors.length; i++) {
        const pos = selectedPositions[i];
        cells.push({ x: pos % cols, y: Math.floor(pos / cols), color: colors[i] });
    }
    return { cells, layout: 'hex', size: Math.max(rows, cols) };
  },

  generateCircles(rings, colors) {
    const cells = [];
    let positions = Array.from({length: rings}, (_, i) => i);
    positions.sort(() => Math.random() - 0.5);
    const selectedPositions = positions.slice(0, colors.length);
    for (let i = 0; i < colors.length; i++) {
        cells.push({ x: 0, y: selectedPositions[i], color: colors[i] });
    }
    return { cells, layout: 'circles', size: rings };
  },

  generateSpiral(count, colors) {
    return this.generateGrid(Math.ceil(Math.sqrt(count * 2)), colors); // Simplify for now
  },

  generateSequence(count, colors) {
    return this.generateGrid(Math.ceil(Math.sqrt(count * 2)), colors); 
  },

  generateTetromino(colors) {
    return this.generateGrid(3, colors); 
  },

  generateMirror(size, colors) {
    return this.generateGrid(size, colors); 
  },

  generateSymbols(count, colors) {
    const symbols = ['★', '▲', '●', '■', '◆'];
    const ret = this.generateGrid(Math.ceil(Math.sqrt(count * 2)), colors);
    ret.cells.forEach(c => {
        c.symbol = symbols[Math.floor(Math.random() * symbols.length)];
    });
    ret.layout = 'symbols';
    return ret;
  },

  generate(shapeType, layoutData, colors) {
    switch (shapeType) {
      case 'grid': return this.generateGrid(layoutData, colors);
      case 'tower': return this.generateTower(layoutData, colors);
      case 'constellation': return this.generateConstellation(layoutData, colors);
      case 'hex': return this.generateHex(3, 3, colors);
      case 'circles': return this.generateCircles(layoutData, colors);
      case 'spiral': return this.generateSpiral(layoutData, colors);
      case 'tetromino': return this.generateTetromino(colors);
      case 'sequence': return this.generateSequence(layoutData, colors);
      case 'mirror': return this.generateMirror(layoutData, colors);
      case 'symbols': return this.generateSymbols(layoutData, colors);
      default: return this.generateGrid(Math.max(2, Math.ceil(Math.sqrt(colors.length))), colors);
    }
  }
};
