const crypto = require('crypto');
const jwt = require('jsonwebtoken');

function hashPassword(password) {
  return crypto.createHash('md5').update(password).digest('hex');
}

const token = jwt.sign({ user: 'admin' }, 'hardcoded-secret-key');
