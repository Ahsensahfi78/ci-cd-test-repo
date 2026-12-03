import express from 'express';

const app = express();

app.use(express.static('public'))

app.get('/', (_request, response) => {
  const version = process.env.APP_VERSION ?? 'development';

  response.type('html').send(`
    <head>
      <link rel="stylesheet" href="/styles.css"></link>
    </head>
    <h1 class='text-danger'>Tecloab Ci/Cd</h1>
    <p class='text-fg-success>The application is running.</p>
    <p class='text-fg-brand'>Version ${version}</p>
  `);
});

app.get('/api/health', (_request, response) => {
  response.json({
    status: 200,
    message: 'health is fine'
  });
});

export default app;
