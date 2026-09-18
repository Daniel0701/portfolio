from pathlib import Path
import sys

from docx import Document


def replace_once(document: Document, old: str, new: str) -> None:
    matches = []
    for paragraph in document.paragraphs:
        for run in paragraph.runs:
            if old in run.text:
                matches.append(run)

    if len(matches) != 1:
        raise RuntimeError(f"Expected one occurrence of {old!r}, found {len(matches)}")

    matches[0].text = matches[0].text.replace(old, new, 1)


def main() -> None:
    source = Path(sys.argv[1])
    output = Path(sys.argv[2])
    output.parent.mkdir(parents=True, exist_ok=True)

    document = Document(source)
    replace_once(
        document,
        "Node.js, Flask, Next.js, RESTful APIs",
        "Node.js, Flask, Next.js, React, RESTful APIs",
    )
    replace_once(document, "Redis, Firebase", "Redis, Firebase, Postman")
    document.save(output)

    check = Document(output)
    full_text = "\n".join(paragraph.text for paragraph in check.paragraphs)
    for required in ("Next.js, React, RESTful APIs", "Redis, Firebase, Postman"):
        if required not in full_text:
            raise RuntimeError(f"Saved document is missing {required!r}")

    print(output)


if __name__ == "__main__":
    main()
