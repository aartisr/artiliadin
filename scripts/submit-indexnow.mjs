#!/usr/bin/env node

/**
 * Submit URLs to IndexNow.
 *
 * Examples:
 *   INDEXNOW_KEY=... node scripts/submit-indexnow.mjs \
 *     --host pleccative.ai-aarti.com \
 *     --url https://pleccative.ai-aarti.com/
 *
 *   node scripts/submit-indexnow.mjs \
 *     --host example.com \
 *     --key "$INDEXNOW_KEY" \
 *     --url-list changed-urls.txt
 *
 * Environment variables:
 *   INDEXNOW_KEY       API key (required unless --key is supplied)
 *   INDEXNOW_HOST      Site host (required unless --host is supplied)
 *   INDEXNOW_ENDPOINT  Override the API endpoint
 *   INDEXNOW_KEY_LOCATION  Override the public key file URL
 */

import { readFile } from 'node:fs/promises';
import process from 'node:process';

const DEFAULT_ENDPOINT = 'https://api.indexnow.org/indexnow';
const MAX_URLS_PER_REQUEST = 10_000;

function printUsage() {
  console.log(`Usage: node scripts/submit-indexnow.mjs [options]

Options:
  --host <hostname>          Site hostname, e.g. example.com
  --key <key>                IndexNow key (or INDEXNOW_KEY)
  --key-location <url>       Public key URL; defaults to https://<host>/<key>.txt
  --url <url>                URL to submit; may be repeated
  --url-list <file>          Text file containing one URL per line
  --endpoint <url>           IndexNow endpoint override
  --help                     Show this help

Environment:
  INDEXNOW_HOST, INDEXNOW_KEY, INDEXNOW_KEY_LOCATION, INDEXNOW_ENDPOINT
`);
}

function parseArgs(argv) {
  const options = {
    host: process.env.INDEXNOW_HOST,
    key: process.env.INDEXNOW_KEY,
    keyLocation: process.env.INDEXNOW_KEY_LOCATION,
    endpoint: process.env.INDEXNOW_ENDPOINT || DEFAULT_ENDPOINT,
    urls: [],
    urlList: [],
  };

  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index];
    if (argument === '--help' || argument === '-h') {
      printUsage();
      process.exit(0);
    }

    const next = argv[index + 1];
    if (!next || next.startsWith('--')) {
      throw new Error(`Missing value for ${argument}`);
    }

    switch (argument) {
      case '--host':
        options.host = next;
        break;
      case '--key':
        options.key = next;
        break;
      case '--key-location':
        options.keyLocation = next;
        break;
      case '--endpoint':
        options.endpoint = next;
        break;
      case '--url':
        options.urls.push(next);
        break;
      case '--url-list':
        options.urlList.push(next);
        break;
      default:
        throw new Error(`Unknown option: ${argument}`);
    }
    index += 1;
  }

  return options;
}

function normalizeHost(host) {
  if (!host) throw new Error('A host is required. Use --host or INDEXNOW_HOST.');
  const value = host.includes('://') ? new URL(host).hostname : host;
  return value.toLowerCase().replace(/\.$/, '');
}

function normalizeUrl(value) {
  const url = new URL(value);
  if (!['http:', 'https:'].includes(url.protocol)) {
    throw new Error(`Unsupported URL protocol: ${value}`);
  }
  return url.toString();
}

async function readUrlFiles(files) {
  const contents = await Promise.all(files.map((file) => readFile(file, 'utf8')));
  return contents.flatMap((content) =>
    content
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith('#')),
  );
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const host = normalizeHost(options.host);
  const key = options.key?.trim();
  if (!key) throw new Error('An IndexNow key is required. Use --key or INDEXNOW_KEY.');

  const rawUrls = [...options.urls, ...(await readUrlFiles(options.urlList))];
  const urls = [...new Set(rawUrls.map(normalizeUrl))];
  if (urls.length === 0) throw new Error('Provide at least one --url or --url-list.');
  if (urls.length > MAX_URLS_PER_REQUEST) {
    throw new Error(`IndexNow accepts at most ${MAX_URLS_PER_REQUEST} URLs per request.`);
  }

  for (const url of urls) {
    if (new URL(url).hostname !== host) {
      throw new Error(`URL host does not match --host: ${url}`);
    }
  }

  const keyLocation = options.keyLocation || `https://${host}/${encodeURIComponent(key)}.txt`;
  const payload = {
    host,
    key,
    keyLocation,
    urlList: urls,
  };

  const response = await fetch(options.endpoint, {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  const responseText = await response.text();
  console.log(`IndexNow response: HTTP ${response.status} ${response.statusText}`);
  if (responseText) console.log(responseText);
  if (!response.ok) {
    throw new Error(`IndexNow submission failed for ${urls.length} URL(s).`);
  }
  console.log(`Submitted ${urls.length} URL(s) for ${host}.`);
}

main().catch((error) => {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
});

