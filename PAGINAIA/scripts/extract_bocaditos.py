from pdfminer.high_level import extract_text
import sys
p = sys.argv[1]
text = extract_text(p)
print(text)
