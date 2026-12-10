import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { randomUUID } from 'node:crypto';
import type { Request, Response } from 'express';
import Redis from 'ioredis';
import { In, Repository } from 'typeorm';
import { MasonryMaterialServiceEntity } from './entities/masonry-material-service.entity';

const COOKIE = 'masonry-material-feed-id';
const KEY_PREFIX = 'masonry-material-feed:';
const TTL_SECONDS = 3600;
const BATCH_SIZE = 100;
const UUID = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;

interface FeedCard {
  position: number;
  id: number;
}

const replaceBatch = `
  if redis.call('GET', KEYS[1]) ~= ARGV[1] then
    return 0
  end
  redis.call('SET', KEYS[1], ARGV[2], 'EX', ARGV[3])
  return 1
`;

@Injectable()
export class MasonryMaterialFeedService implements OnModuleDestroy {
  private readonly redis: Redis;

  constructor(
    config: ConfigService,
    @InjectRepository(MasonryMaterialServiceEntity)
    private readonly materials: Repository<MasonryMaterialServiceEntity>,
  ) {
    this.redis = new Redis({
      host: config.get('REDIS_HOST', 'localhost'),
      port: Number(config.get('REDIS_PORT', 6379)),
      lazyConnect: true,
      maxRetriesPerRequest: 1,
    });
  }

  getSessionId(request: Request, response: Response): string {
    const cookie: unknown = request.cookies?.[COOKIE];
    const id = typeof cookie === 'string' && UUID.test(cookie) ? cookie : randomUUID();
    response.cookie(COOKIE, id, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/api/masonry-materials/feed',
      maxAge: TTL_SECONDS * 1000,
    });
    return id;
  }

  async prepare(sessionId: string): Promise<void> {
    await this.readOrCreate(KEY_PREFIX + sessionId);
  }

  async getNext(
    sessionId: string,
    currentId?: number,
  ): Promise<MasonryMaterialServiceEntity | null> {
    const key = KEY_PREFIX + sessionId;
    const value = await this.readOrCreate(key);
    if (value === null) return null;

    const cards: FeedCard[] = JSON.parse(value);
    const index = cards.findIndex((card) => card.id === currentId);
    const next = await this.firstPublished(cards.slice(index + 1));
    if (next) return next;

    // Пакет исчерпан. Если параллельный запрос уже сменил его, используем его результат.
    let replacement = await this.sample(cards.map(({ id }) => id), currentId);
    const changed = await this.redis.eval(
      replaceBatch,
      1,
      key,
      value,
      JSON.stringify(replacement),
      TTL_SECONDS,
    );
    if (!changed) {
      const current = await this.readOrCreate(key);
      replacement = current === null ? [] : JSON.parse(current);
    }

    return this.firstPublished(replacement);
  }

  onModuleDestroy(): void {
    this.redis.disconnect();
  }

  private async readOrCreate(key: string): Promise<string | null> {
    const saved = await this.redis.getex(key, 'EX', TTL_SECONDS);
    if (saved !== null && saved !== '[]') return saved;

    const cards = await this.sample();
    if (cards.length === 0) return null;

    const value = JSON.stringify(cards);
    const created = saved === null
      ? await this.redis.set(key, value, 'EX', TTL_SECONDS, 'NX')
      : await this.redis.eval(replaceBatch, 1, key, saved, value, TTL_SECONDS);

    return created ? value : this.redis.getex(key, 'EX', TTL_SECONDS);
  }

  private async sample(previousIds: number[] = [], currentId?: number): Promise<FeedCard[]> {
    const rows = await this.materials
      .createQueryBuilder('material')
      .select('material.id', 'id')
      .where('material.status = :status', { status: 'published' })
      .orderBy(
        `CASE WHEN material.id = :currentId THEN 2
              WHEN material.id = ANY(CAST(:previousIds AS integer[])) THEN 1
              ELSE 0 END`,
        'ASC',
      )
      .addOrderBy('random()')
      .setParameters({ previousIds, currentId: currentId ?? null })
      .limit(BATCH_SIZE)
      .getRawMany<{ id: number }>();

    return rows.map(({ id }, index) => ({ position: index + 1, id }));
  }

  private async firstPublished(cards: FeedCard[]): Promise<MasonryMaterialServiceEntity | null> {
    const first = cards[0];
    if (!first) return null;

    const material = await this.materials.findOneBy({ id: first.id, status: 'published' });
    if (material || cards.length === 1) return material;

    const remaining = await this.materials.findBy({
      id: In(cards.slice(1).map((card) => card.id)),
      status: 'published',
    });
    const byId = new Map(remaining.map((card) => [card.id, card]));
    for (const card of cards.slice(1)) {
      const published = byId.get(card.id);
      if (published) return published;
    }

    return null;
  }
}
