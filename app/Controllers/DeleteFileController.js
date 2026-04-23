import fs from 'node:fs/promises';
import path from 'node:path';
import CONSTANTS from '../../bootstrap/config.js';

export default async function DeleteFileController(request, response) {
    try {
        const { name } = request.params;
        const filePath = path.join(CONSTANTS.DIR, 'storage', name);
        await fs.unlink(filePath);
        return response.send('Arquivo deletado com sucesso');
    } catch {
        return response.send('Erro ao deletar arquivo');
    }
}