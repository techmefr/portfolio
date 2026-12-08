module.exports = ({ env }) => ({
  connection: {
    client: 'postgres',
    connection: {
      host: env('DATABASE_HOST', 'db'),
      port: env.int('DATABASE_PORT', 5432),
      database: env('DATABASE_NAME', 'gcompi'),
      user: env('DATABASE_USERNAME', 'gcompi'),
      password: env('DATABASE_PASSWORD'),
      ssl: false,
    },
  },
});
