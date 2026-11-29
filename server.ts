import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isProduction = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT) || 3000;

// Cryptographically random fallback ensures no hardcoded secret exists in source code.
const ENQUIRY_HMAC_KEY =
  process.env.ENQUIRY_HMAC_SECRET && process.env.ENQUIRY_HMAC_SECRET.trim().length >= 32
    ? process.env.ENQUIRY_HMAC_SECRET.trim()
    : crypto.randomBytes(32).toString('hex');

const CHALLENGE_TTL_MS = 15 * 60 * 1000; // 15 minutes
const MIN_HUMAN_FILL_MS = 2000; // 2 seconds minimum dwell time
const MAX_STORED_ENQUIRIES = 100;

// Track used nonces to prevent token replay attacks.
const consumedNonces = new Map<string, number>();

interface EnquiryRecord {
  referenceId: string;
  receivedAt: string;
  projectType: string;
  location: string;
  budget: string;
  summaryLength: number;
}

const enquiryAuditLog: EnquiryRecord[] = [];

// Sliding-window IP rate limiter
interface RateBucket {
  timestamps: number[];
}
const rateBuckets = new Map<string, RateBucket>();

function createRateLimiter(maxRequests: number, windowMs: number) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const now = Date.now();
    const key = `${req.path}:${req.ip || 'unknown'}`;
    const bucket = rateBuckets.get(key) ?? { timestamps: [] };
    bucket.timestamps = bucket.timestamps.filter((t) => now - t < windowMs);

    if (bucket.timestamps.length >= maxRequests) {
      res.status(429).json({
        ok: false,
        error: 'Too many requests. Please wait a few minutes before trying again.',
      });
      return;
    }

    bucket.timestamps.push(now);
    rateBuckets.set(key, bucket);

    // Opportunistic pruning
    if (rateBuckets.size > 500) {
      for (const [k, b] of rateBuckets.entries()) {
        if (b.timestamps.every((t) => now - t >= windowMs)) {
          rateBuckets.delete(k);
        }
      }
    }
    next();
  };
}

function pruneExpiredNonces(): void {
  const now = Date.now();
  for (const [nonce, expiresAt] of consumedNonces.entries()) {
    if (expiresAt <= now) {
      consumedNonces.delete(nonce);
    }
  }
}

function signChallengePayload(payloadB64: string): string {
  return crypto.createHmac('sha256', ENQUIRY_HMAC_KEY).update(payloadB64).digest('base64url');
}

function issueChallengeToken(): string {
  const now = Date.now();
  const payload = {
    nonce: crypto.randomBytes(16).toString('hex'),
    iat: now,
    exp: now + CHALLENGE_TTL_MS,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = signChallengePayload(payloadB64);
  return `${payloadB64}.${signature}`;
}

function verifyAndConsumeChallenge(token: string): { valid: boolean; reason?: string } {
  if (typeof token !== 'string' || token.length < 20 || token.length > 512) {
    return { valid: false, reason: 'Missing or malformed security verification token.' };
  }
  const parts = token.split('.');
  if (parts.length !== 2) {
    return { valid: false, reason: 'Invalid security token structure.' };
  }
  const [payloadB64, providedSig] = parts;
  const expectedSig = signChallengePayload(payloadB64);

  const providedBuf = Buffer.from(providedSig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (
    providedBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(providedBuf, expectedBuf)
  ) {
    return { valid: false, reason: 'Security token signature verification failed.' };
  }

  let parsed: { nonce?: unknown; iat?: unknown; exp?: unknown };
  try {
    parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
  } catch {
    return { valid: false, reason: 'Unreadable security token payload.' };
  }

  if (
    typeof parsed.nonce !== 'string' ||
    typeof parsed.iat !== 'number' ||
    typeof parsed.exp !== 'number'
  ) {
    return { valid: false, reason: 'Incomplete security token claims.' };
  }

  const now = Date.now();
  if (now > parsed.exp) {
    return { valid: false, reason: 'Security session expired. Please refresh and submit again.' };
  }
  if (now - parsed.iat < MIN_HUMAN_FILL_MS) {
    return { valid: false, reason: 'Submission occurred too quickly. Please review and try again.' };
  }

  pruneExpiredNonces();
  if (consumedNonces.has(parsed.nonce)) {
    return { valid: false, reason: 'This form token has already been used.' };
  }
  consumedNonces.set(parsed.nonce, parsed.exp);
  return { valid: true };
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200D\uFEFF]/g, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLength);
}

const ALLOWED_PROJECT_TYPES = new Set([
  'Cultural & Civic',
  'Private Residence',
  'Interior Architecture',
  'Hospitality & Resort',
  'Commercial & Mixed-Use',
  'Urban Masterplanning',
  'Spatial Pavilion / Installation',
]);

const ALLOWED_BUDGETS = new Set([
  'Undisclosed',
  'Under $1M',
  '$1M – $5M',
  '$5M – $25M',
  '$25M – $100M',
  '$100M+',
]);

const ALLOWED_ENQUIRY_KEYS = new Set([
  'name',
  'email',
  'company',
  'projectType',
  'location',
  'budget',
  'description',
  'additionalDetails',
  'consent',
  'website_url',
  'challengeToken',
]);

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

function isValidSameOrigin(req: Request): boolean {
  const hostHeader = (req.headers['x-forwarded-host'] || req.headers.host || '').toString().split(',')[0].trim();
  const origin = req.headers.origin;
  const referer = req.headers.referer;

  const allowedHosts = new Set<string>();
  if (hostHeader) allowedHosts.add(hostHeader.toLowerCase());
  if (process.env.APP_URL) {
    try {
      allowedHosts.add(new URL(process.env.APP_URL).host.toLowerCase());
    } catch {
      // ignore invalid APP_URL
    }
  }

  if (origin) {
    try {
      const originHost = new URL(origin).host.toLowerCase();
      return allowedHosts.has(originHost);
    } catch {
      return false;
    }
  }

  if (referer) {
    try {
      const refererHost = new URL(referer).host.toLowerCase();
      return allowedHosts.has(refererHost);
    } catch {
      return false;
    }
  }

  return req.headers['sec-fetch-site'] === 'same-origin';
}

async function startServer(): Promise<void> {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Security headers applied to every response
  app.use((_req: Request, res: Response, next: NextFunction) => {
    const scriptSrc = isProduction
      ? "script-src 'self'"
      : "script-src 'self' 'unsafe-inline'";
    const connectSrc = isProduction
      ? "connect-src 'self'"
      : "connect-src 'self' ws: wss:";

    const csp = [
      "default-src 'self'",
      scriptSrc,
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data: blob:",
      connectSrc,
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      ...(isProduction ? ['upgrade-insecure-requests'] : []),
    ].join('; ');

    res.setHeader('Content-Security-Policy', csp);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader(
      'Permissions-Policy',
      'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()'
    );
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    if (isProduction) {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    next();
  });

  // Strict JSON body limit to prevent payload exhaustion
  app.use('/api', express.json({ limit: '16kb', strict: true }));

  // Malformed JSON handler
  app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
    if (req.path.startsWith('/api') && err instanceof SyntaxError) {
      res.status(400).json({ ok: false, error: 'Malformed JSON request payload.' });
      return;
    }
    next(err);
  });

  // Issue single-use cryptographic anti-spam challenge token
  app.get(
    '/api/enquiries/challenge',
    createRateLimiter(45, 5 * 60 * 1000),
    (_req: Request, res: Response) => {
      res.setHeader('Cache-Control', 'no-store');
      res.json({
        ok: true,
        token: issueChallengeToken(),
      });
    }
  );

  // Submit project enquiry with CSRF, honeypot, cryptographic token, and strict schema validation
  app.post(
    '/api/enquiries',
    createRateLimiter(10, 15 * 60 * 1000),
    (req: Request, res: Response) => {
      res.setHeader('Cache-Control', 'no-store');

      if (!isValidSameOrigin(req)) {
        res.status(403).json({ ok: false, error: 'Cross-origin submission rejected.' });
        return;
      }

      if (req.headers['x-requested-with'] !== 'XMLHttpRequest') {
        res.status(403).json({ ok: false, error: 'Missing required security header.' });
        return;
      }

      const body = req.body;
      if (!body || typeof body !== 'object' || Array.isArray(body)) {
        res.status(400).json({ ok: false, error: 'Invalid request body.' });
        return;
      }

      // Reject unknown or prototype-polluting keys
      const rawKeys = Object.keys(body);
      for (const key of rawKeys) {
        if (!ALLOWED_ENQUIRY_KEYS.has(key)) {
          res.status(400).json({ ok: false, error: 'Unexpected parameter in submission.' });
          return;
        }
      }

      // Honeypot check (bots fill hidden fields)
      if (typeof body.website_url === 'string' && body.website_url.trim().length > 0) {
        res.status(400).json({ ok: false, error: 'Automated submission blocked.' });
        return;
      }

      // Single-use HMAC token check
      const tokenCheck = verifyAndConsumeChallenge(body.challengeToken);
      if (!tokenCheck.valid) {
        res.status(400).json({ ok: false, error: tokenCheck.reason });
        return;
      }

      const name = sanitizeText(body.name, 100);
      const email = sanitizeText(body.email, 160).toLowerCase();
      const company = sanitizeText(body.company, 120);
      const projectType = sanitizeText(body.projectType, 64);
      const location = sanitizeText(body.location, 120);
      const budget = sanitizeText(body.budget || 'Undisclosed', 48);
      const description = sanitizeText(body.description, 2000);
      const additionalDetails = sanitizeText(body.additionalDetails, 1000);
      const consent = body.consent === true;

      if (name.length < 2) {
        res.status(400).json({ ok: false, error: 'Please provide your full name (at least 2 characters).' });
        return;
      }
      if (!EMAIL_REGEX.test(email)) {
        res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
        return;
      }
      if (!ALLOWED_PROJECT_TYPES.has(projectType)) {
        res.status(400).json({ ok: false, error: 'Please select a valid project typology.' });
        return;
      }
      if (location.length < 2) {
        res.status(400).json({ ok: false, error: 'Please specify the project city or region.' });
        return;
      }
      if (!ALLOWED_BUDGETS.has(budget)) {
        res.status(400).json({ ok: false, error: 'Invalid budget range selection.' });
        return;
      }
      if (description.length < 20) {
        res.status(400).json({
          ok: false,
          error: 'Please share a brief architectural overview (at least 20 characters).',
        });
        return;
      }
      if (!consent) {
        res.status(400).json({
          ok: false,
          error: 'Please confirm acknowledgement of our privacy and submission terms.',
        });
        return;
      }

      const referenceId = `VELA-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
      const record: EnquiryRecord = {
        referenceId,
        receivedAt: new Date().toISOString(),
        projectType,
        location,
        budget,
        summaryLength: description.length + additionalDetails.length + company.length,
      };

      if (enquiryAuditLog.length >= MAX_STORED_ENQUIRIES) {
        enquiryAuditLog.shift();
      }
      enquiryAuditLog.push(record);

      res.status(201).json({
        ok: true,
        referenceId,
        receivedAt: record.receivedAt,
        projectType: record.projectType,
        location: record.location,
        message: 'Commission enquiry verified and logged securely.',
      });
    }
  );

  // Unknown API route handler
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ ok: false, error: 'Endpoint not found.' });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const indexHtml = path.resolve(distDir, 'index.html');
    app.use(
      express.static(distDir, {
        index: false,
        maxAge: '7d',
        setHeaders(res, filePath) {
          if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      })
    );
    app.get('*', (_req: Request, res: Response) => {
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Production build not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`VELA ARCHITECTS server listening on port ${PORT} (${isProduction ? 'production' : 'development'})`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
