import { createApp } from './app.js';
import { getEnv } from './env.js';

const env = getEnv();
const app = createApp();

app.listen(env.PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`HealthSphere server listening on port ${env.PORT}`);
});

