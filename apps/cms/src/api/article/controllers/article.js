const { factories } = require('@strapi/strapi');

// Editorial content is public only through published REST reads. Admin
// Content Manager retains its independent authenticated draft workflow.
function publishedOnly(ctx) {
  if (ctx.query.status !== undefined && ctx.query.status !== 'published') {
    ctx.throw(403, 'Draft reads are restricted to the editorial administration');
  }
  ctx.query.status = 'published';
}

module.exports = factories.createCoreController('api::article.article', () => ({
  async find(ctx) {
    publishedOnly(ctx);
    return super.find(ctx);
  },
  async findOne(ctx) {
    publishedOnly(ctx);
    return super.findOne(ctx);
  },
}));
