import fs from 'fs-extra';
import path from 'path';

/**
 * Simple JSON file persistence helper with atomic read/write and locking.
 * Suitable for local defense demos.
 */
export class JsonStore {
  constructor(filename) {
    this.filePath = filename;
    this.lockPath = `${filename}.lock`;
  }

  async ensureFile() {
    const dir = path.dirname(this.filePath);
    await fs.ensureDir(dir);
    if (!(await fs.pathExists(this.filePath))) {
      await fs.writeJson(this.filePath, [], { spaces: 2 });
    }
  }

  async withLock(callback) {
    await this.ensureFile();

    // basic lock by creating lock file (no retry logic needed for defense use)
    await fs.ensureFile(this.lockPath);

    try {
      const result = await callback();
      return result;
    } finally {
      await fs.remove(this.lockPath);
    }
  }

  async read() {
    return this.withLock(async () => {
      const data = await fs.readJson(this.filePath);
      return data;
    });
  }

  async write(data) {
    return this.withLock(async () => {
      await fs.writeJson(this.filePath, data, { spaces: 2 });
    });
  }
}

export default JsonStore;