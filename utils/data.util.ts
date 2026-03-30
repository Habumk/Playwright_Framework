import fs from 'fs';

export function loadJsonData(path: string) {
    const rawData = fs.readFileSync(path);
    return JSON.parse(rawData.toString());
}