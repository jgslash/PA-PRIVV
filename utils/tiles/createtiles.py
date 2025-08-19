import sys
from PIL import Image
from PIL import ImageDraw
import os, shutil
from tqdm import tqdm

cwidth = 256
cheight = 256
chunksize = 256

folder = '../../tiles/0/'

chunktest = Image.open("./ChunkTest.png")
map = Image.open("./map.png")
roundland = Image.open("./roundland.png")
roundsea = Image.open("./roundsea.png")

blue = (202, 227, 255)
white = (255, 255, 255)

def checkpixel(x, y):
    if 0 <= x < 4096 and 0 <= y < 4096:
        return map.getpixel((x, y))
    else:
        return blue

def generatetile(TILEX, TILEY):
    image = Image.new('RGB', (256, 256), color='white')
    draw = ImageDraw.Draw(image)

    for y in range(16):
        for x in range(16):
            color = map.getpixel((TILEX * 16 + x, TILEY * 16 + y))
            draw.rectangle([(x * 16, y * 16), (x * 16 + 16, y * 16 + 16)], fill=color)

            colorbottom = checkpixel(TILEX * 16 + x, TILEY * 16 + y + 1)
            colortop = checkpixel(TILEX * 16 + x, TILEY * 16 + y - 1)
            colorright = checkpixel(TILEX * 16 + x + 1, TILEY * 16 + y)
            colorleft = checkpixel(TILEX * 16 + x - 1, TILEY * 16 + y)
            colortopright = checkpixel(TILEX * 16 + x + 1, TILEY * 16 + y - 1)
            colortopleft = checkpixel(TILEX * 16 + x - 1, TILEY * 16 + y - 1)
            colorbottomright = checkpixel(TILEX * 16 + x + 1, TILEY * 16 + y + 1)
            colorbottomleft = checkpixel(TILEX * 16 + x - 1, TILEY * 16 + y + 1)

            if color == white:
                
                if colortopright != white:
                    if colortop == blue and colorright == blue:
                        drawroundland = roundland.transpose(Image.FLIP_LEFT_RIGHT).transpose(Image.FLIP_TOP_BOTTOM)
                        image.paste(drawroundland, (x * 16 + (16-5), y * 16))
                
                if colortopleft != white:
                    if colortop == blue and colorleft == blue:
                        drawroundland = roundland.transpose(Image.FLIP_TOP_BOTTOM)
                        image.paste(drawroundland, (x * 16, y * 16))
                
                if colorbottomright != white:
                    if colorbottom == blue and colorright == blue:
                        drawroundland = roundland.transpose(Image.FLIP_LEFT_RIGHT)
                        image.paste(drawroundland, (x * 16 + (16-5), y * 16 + (16-5)))
                
                if colorbottomleft != white:
                    if colorbottom == blue and colorleft == blue:
                        drawroundland = roundland
                        image.paste(drawroundland, (x * 16, y * 16 + (16-5)))
            
            elif color == blue:
                
                if colortop == white and colorright == white:
                    drawroundsea = roundsea.transpose(Image.FLIP_LEFT_RIGHT).transpose(Image.FLIP_TOP_BOTTOM)
                    image.paste(drawroundsea, (x * 16 + (16 - 5), y * 16))

                if colortop == white and colorleft == white:
                    drawroundsea = roundsea.transpose(Image.FLIP_TOP_BOTTOM)
                    image.paste(drawroundsea, (x * 16, y * 16))

                if colorbottom == white and colorright == white:
                    drawroundsea = roundsea.transpose(Image.FLIP_LEFT_RIGHT)
                    image.paste(drawroundsea, (x * 16 + (16 - 5), y * 16 + (16 - 5)))

                if colorbottom == white and colorleft == white:
                    drawroundsea = roundsea
                    image.paste(drawroundsea, (x * 16, y * 16 + (16 - 5)))
            
    return image

for filename in os.listdir(folder):
    file_path = os.path.join(folder, filename)
    try:
        if os.path.isfile(file_path) or os.path.islink(file_path):
            os.unlink(file_path)
        elif os.path.isdir(file_path):
            shutil.rmtree(file_path)
    except Exception as e:
        sys.exit('Failed to delete %s. Reason: %s' % (file_path, e))

print("Making tiles... please wait...")

total_tiles = sum(2 ** i * 2 ** i for i in range(9))

with tqdm(total=total_tiles) as pbar:
    for i in range(9):
        os.makedirs(f"{folder}/{i}/")
        for x in range(2 ** i):
            os.makedirs(f"{folder}/{i}/{x}/")
            for y in range(2 ** i):
                if i == 8:
                    image = generatetile(x, y)
                else:
                    image = Image.new('RGB', (chunksize, chunksize), color=(202, 227, 255))
                
                image.save(f"{folder}/{i}/{x}/{y}.png", "PNG")
                pbar.update(1)

print("Tiles created!")

input("Press Enter to exit...")