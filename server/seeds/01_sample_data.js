const sample = require('./sample_data.json');
exports.seed = async function(knex){
  await knex('listings').del();
  await knex('listings').insert(sample.listings);
};
