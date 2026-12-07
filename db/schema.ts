import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
export const submissions = sqliteTable('submissions', {
 id: text('id').primaryKey(), kind: text('kind').notNull(), name: text('name').notNull(), email: text('email').notNull(),
 interest: text('interest').notNull(), message: text('message').notNull(), amount: integer('amount'), frequency: text('frequency'),
 createdAt: integer('created_at').notNull(),
});
