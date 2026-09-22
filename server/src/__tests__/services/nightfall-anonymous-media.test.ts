import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getDb, initDb } from '../../db/index.js';
import { runImageGeneration } from '../../services/media.js';

describe('NightFall anonymous media baseline', () => {
  beforeEach(() => {
    initDb();
    const db=getDb();
    db.prepare("DELETE FROM media_models WHERE platform='pollinations' AND model_id IN ('flux','turbo')").run();
  });

  it('has a repair helper that restores anonymous Pollinations image rows', async () => {
    const media=await import('../../services/media.js');
    expect(typeof (media as any).ensureAnonymousMediaBaseline).toBe('function');
    (media as any).ensureAnonymousMediaBaseline();
    const rows=getDb().prepare("SELECT model_id,priority,enabled FROM media_models WHERE platform='pollinations' AND modality='image' ORDER BY priority").all() as any[];
    expect(rows.map(r=>r.model_id)).toEqual(['flux','turbo']);
    expect(rows.every(r=>r.enabled===1)).toBe(true);
  });
});
