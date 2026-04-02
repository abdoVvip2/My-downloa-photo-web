const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();

// إعدادات للسماح بالبيانات الضخمة (الصور)
app.use(cors());
app.use(bodyParser.json({ limit: '20mb' }));
app.use(express.static('public'));

// إنشاء مجلد الصور إذا لم يكن موجوداً
const uploadDir = path.join(__dirname, 'public', 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

// المسار لاستقبال الصورة
app.post('/upload', (req, res) => {
    const { image } = req.body;
    if (!image) return res.status(400).json({ error: "No image data" });

    const base64Data = image.replace(/^data:image\/png;base64,/, "");
    const fileName = `ad_${Date.now()}.png`;
    const filePath = path.join(uploadDir, fileName);

    fs.writeFile(filePath, base64Data, 'base64', (err) => {
        if (err) return res.status(500).json({ error: "Save failed" });
        
        // نرسل الرابط النسبي للصورة
        res.json({ 
            success: true, 
            redirectUrl: `/download.html?file=${fileName}` 
        });
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
