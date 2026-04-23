import fs from 'node:fs/promises';
import path from 'node:path';
import CONSTANTS from '../../bootstrap/config.js';

export default async function CreateFileController(request, response) {
    try {
        const { name, content } = request.body;
        const filePath = path.join(CONSTANTS.DIR, 'storage', name);
        await fs.writeFile(filePath, content, 'utf-8');
        return response.send('Arquivo criado com sucesso');
    } catch {
        return response.send('Erro ao criar arquivo');
    }
}