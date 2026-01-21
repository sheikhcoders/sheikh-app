import { generateOpenAPISpec } from '../lib/openapi-generator';
import * as fs from 'fs';
import * as path from 'path';

const spec = generateOpenAPISpec();
const outputPath = path.join(process.cwd(), 'public', 'openapi.json');

if (!fs.existsSync(path.join(process.cwd(), 'public'))) {
  fs.mkdirSync(path.join(process.cwd(), 'public'));
}

fs.writeFileSync(outputPath, JSON.stringify(spec, null, 2));
console.log(`OpenAPI spec generated at ${outputPath}`);
