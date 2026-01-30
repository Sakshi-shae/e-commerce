const multer = require('multer');

// Store file in memory to save as Buffer in MongoDB
const storage = multer.memoryStorage();

const upload = multer({ storage: storage });

module.exports = upload;
