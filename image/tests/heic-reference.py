# sRGB PNGs of a folder's HEIC files, decoded by libheif: <folder> <out>
import io, os, sys
from PIL import Image, ImageCms
import pillow_heif

pillow_heif.register_heif_opener()
folder, out = sys.argv[1:3]
for root, dirs, files in os.walk(folder):
    dirs[:] = [d for d in dirs if not d.startswith('.')]
    for f in files:
        if not f.lower().endswith(('.heic', '.heif')):
            continue
        full = os.path.join(root, f)
        to = os.path.join(out, os.path.relpath(full, folder).replace(os.sep, '__') + '.png')
        if os.path.exists(to):
            continue
        try:
            im = Image.open(full)
            im.load()
            icc = im.info.get('icc_profile')
            alpha = im.getchannel('A') if im.mode == 'RGBA' else None
            im = im.convert('RGB')
            if icc:
                im = ImageCms.profileToProfile(im, ImageCms.ImageCmsProfile(io.BytesIO(icc)), ImageCms.createProfile('sRGB'))
            if alpha:
                im.putalpha(alpha)
            im.thumbnail((1024, 1024))
            im.save(to)
        except Exception as err:
            print(f'No reference for {f}: {err}', file=sys.stderr)
