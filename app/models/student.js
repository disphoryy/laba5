const mongoose = require('mongoose');

module.exports = mongoose.model('Student', {
  name: String,
  surname: String,
  birthDate: String,
  group: String
});
