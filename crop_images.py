from PIL import Image
import os

files = ['public/app-home.jpg', 'public/app-chat.jpg', 'public/app-list.jpg', 'public/app-details.jpg']

for f in files:
    if os.path.exists(f):
        try:
            img = Image.open(f)
            # Crop top 60 pixels (assuming status bar height around there for 1024 height)
            # 1024 height -> ~6% is usually status bar. 60px seems safe. 
            # User asked to crop "top status bar".
            cropped = img.crop((0, 80, img.width, img.height))
            cropped.save(f)
            print(f"Cropped {f}")
        except Exception as e:
            print(f"Error processing {f}: {e}")
