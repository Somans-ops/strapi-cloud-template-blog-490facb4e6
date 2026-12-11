'use strict';

/**
 * sl-package-list controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::sl-package-list.sl-package-list', ({ strapi }) => ({
  async find(ctx) {
    const pagination = ctx.query?.pagination || {};

    // Return up to 500 packages unless the caller sets its own page size.
    // Skipped for start/limit requests: Strapi rejects mixing those with pageSize.
    if (pagination.start === undefined && pagination.limit === undefined) {
      ctx.query = {
        ...ctx.query,
        pagination: {
          ...pagination,
          pageSize: pagination.pageSize || 500,
        },
      };
    }

    return super.find(ctx);
  },
}));
