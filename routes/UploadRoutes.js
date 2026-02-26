const router = require('express').Router();
const upload = require('./upload.middleware');

router.post('/upload', upload.single('file'), (req, res) => {
  res.json({ path: req.file.path });
});

module.exports = router;