import dotenv from 'dotenv';
// import Redis from 'ioredis';
dotenv.config();


import { Redis } from '@upstash/redis'
export const redis = new Redis({
  url: 'https://dominant-wasp-15569.upstash.io',
  token: 'ATzRAAIjcDFhNmRlZTU2OWZlMDM0YjQwODI4MTI5OWIxMzdmMGNmN3AxMA',
})

await redis.set("foo", "bar");
await redis.get("foo");