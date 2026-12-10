import pymupdf, pathlib
OUT = pathlib.Path(r"C:\Users\Nutzer1\Desktop\Alles Wiebke\ingenieurbueo-auner\print\pdf")
PREV = pathlib.Path(r"C:\Users\Nutzer1\Desktop\Alles Wiebke\ingenieurbueo-auner\print\preview")
for pdf in sorted(OUT.glob("*.pdf")):
    doc = pymupdf.open(pdf)
    fonts = set()
    for page in doc:
        for f in page.get_fonts(full=True):
            fonts.add((f[3], f[1], f[2]))  # basefont, ext, type
    not_embedded = [f for f in fonts if not f[1]]
    print(pdf.name, "| distinct fonts:", len(fonts), "| not embedded:", not_embedded)
    doc.close()

doc = pymupdf.open(OUT / "partner-flyer-a4-z-falz.pdf")
page = doc[1]
pix = page.get_pixmap(dpi=150)
pix.save(PREV / "partner-p2-hi.png")
clip = pymupdf.Rect(566, 380, 842, 595)
pix2 = page.get_pixmap(dpi=200, clip=clip)
pix2.save(PREV / "partner-p2-bottomright.png")
print("saved hi-res previews")
