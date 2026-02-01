const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const files = ['app-home.jpg', 'app-chat.jpg', 'app-list.jpg'];
const publicDir = path.join(__dirname, 'public');

async function cropImage(file) {
    const filePath = path.join(publicDir, file);
    const tempPath = path.join(publicDir, `temp-${file}`);

    try {
        const metadata = await sharp(filePath).metadata();
        // Crop top 30 pixels (Conservative estimate for status bar)
        await sharp(filePath)
            .extract({ left: 0, top: 30, width: metadata.width, height: metadata.height - 30 })
            .toFile(tempPath);

        fs.renameSync(tempPath, filePath);
        console.log(`Cropped ${file}`);
    } catch (err) {
        console.error(`Error cropping ${file}:`, err);
    }
}

(async () => {
    for (const file of files) {
        if (fs.existsSync(path.join(publicDir, file))) {
            await cropImage(file);
        }
    }
})();
