import { readdir } from 'fs/promises';
import { existsSync, readFileSync } from 'fs';
import { join, relative, posix } from 'path';
import { Client } from 'ssh2';

// Credenciais ficam em .env.deploy (ignorado pelo Git), nunca no código.
// Formato: DEPLOY_HOST=..., DEPLOY_PORT=..., DEPLOY_USER=..., DEPLOY_PASSWORD=..., DEPLOY_REMOTE_DIR=...
if (existsSync('.env.deploy')) {
  for (const line of readFileSync('.env.deploy', 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
}
const need = ['DEPLOY_HOST', 'DEPLOY_PORT', 'DEPLOY_USER', 'DEPLOY_PASSWORD', 'DEPLOY_REMOTE_DIR'].filter((k) => !process.env[k]);
if (need.length) {
  console.error(`Faltam variáveis de deploy: ${need.join(', ')} (crie o arquivo .env.deploy)`);
  process.exit(1);
}

const config = {
  host: process.env.DEPLOY_HOST,
  port: Number(process.env.DEPLOY_PORT),
  username: process.env.DEPLOY_USER,
  password: process.env.DEPLOY_PASSWORD,
};

const LOCAL_DIR = './out';
const REMOTE_DIR = process.env.DEPLOY_REMOTE_DIR;

async function getAllFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      const sub = await getAllFiles(fullPath);
      files.push(...sub);
    } else {
      files.push(fullPath);
    }
  }
  return files;
}

function uploadFile(sftp, localPath, remotePath) {
  return new Promise((resolve, reject) => {
    sftp.fastPut(localPath, remotePath, (err) => {
      if (err) reject(err);
      else resolve();
    });
  });
}

function mkdirRemote(sftp, dir) {
  return new Promise((resolve) => {
    sftp.mkdir(dir, () => resolve()); // ignore errors (dir may exist)
  });
}

async function deploy() {
  const conn = new Client();

  conn.on('ready', async () => {
    console.log('✅ Conectado ao servidor SSH!');
    conn.sftp(async (err, sftp) => {
      if (err) { console.error('Erro SFTP:', err); conn.end(); return; }

      const files = await getAllFiles(LOCAL_DIR);
      console.log(`📁 ${files.length} arquivos encontrados para upload...\n`);

      // Create all necessary remote directories first
      const dirs = new Set();
      for (const file of files) {
        const rel = relative(LOCAL_DIR, file);
        const parts = rel.split(/[\\/]/);
        parts.pop(); // remove filename
        let acc = REMOTE_DIR;
        for (const part of parts) {
          acc = posix.join(acc, part);
          dirs.add(acc);
        }
      }
      for (const dir of dirs) {
        await mkdirRemote(sftp, dir);
      }

      // Upload all files
      let count = 0;
      for (const file of files) {
        const rel = relative(LOCAL_DIR, file).replace(/\\/g, '/');
        const remotePath = posix.join(REMOTE_DIR, rel);
        try {
          await uploadFile(sftp, file, remotePath);
          count++;
          process.stdout.write(`\r⬆️  Enviando... ${count}/${files.length} — ${rel}`);
        } catch (e) {
          console.error(`\n❌ Erro ao enviar ${rel}:`, e.message);
        }
      }

      console.log(`\n\n🚀 Deploy concluído! ${count}/${files.length} arquivos enviados.`);
      conn.end();
    });
  });

  conn.on('error', (err) => {
    console.error('❌ Erro de conexão:', err.message);
  });

  conn.connect(config);
}

deploy();
