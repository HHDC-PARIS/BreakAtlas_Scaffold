exports.up = function(knex) {
  return knex.schema
    .createTable('users', t=>{
      t.increments('id').primary();
      t.string('name').notNullable();
      t.string('email').unique().notNullable();
      t.string('password_hash').notNullable();
      t.string('crew');
      t.string('country');
      t.string('avatar');
      t.timestamp('created_at').defaultTo(knex.fn.now());
    })
    .createTable('listings', t=>{
      t.string('id').primary();
      t.string('title').notNullable();
      t.string('type').notNullable(); // training|jam|cypher
      t.string('city');
      t.string('country');
      t.string('venue');
      t.float('lat');
      t.float('lon');
      t.timestamp('datetime');
      t.string('crew');
      t.string('contact');
      t.text('tags');
      t.text('photos'); // JSON array of photo URLs
      t.integer('created_by').unsigned().references('id').inTable('users');
      t.timestamp('created_at').defaultTo(knex.fn.now());
    })
    .createTable('rsvps', t=>{
      t.increments('id').primary();
      t.string('listing_id').references('id').inTable('listings');
      t.integer('user_id').unsigned().references('id').inTable('users');
      t.timestamp('created_at').defaultTo(knex.fn.now());
      t.unique(['listing_id','user_id']);
    })
    .createTable('favorites', t=>{
      t.increments('id').primary();
      t.integer('user_id').unsigned().references('id').inTable('users');
      t.string('listing_id').references('id').inTable('listings');
      t.unique(['user_id','listing_id']);
    });
};

exports.down = function(knex) {
  return knex.schema
    .dropTableIfExists('favorites')
    .dropTableIfExists('rsvps')
    .dropTableIfExists('listings')
    .dropTableIfExists('users');
};
