import joblib
import pandas as pd

START_CODON = "ATG"
STOP_CODONS = {"TAA", "TAG", "TGA"}


def gc_content(seq):
    return ((seq.count("G") + seq.count("C")) / len(seq)) * 100


def extract_features(seq):
    return {
        "length": len(seq),
        "gc_content": gc_content(seq),
        "has_start": 1 if seq.startswith("ATG") else 0,
        "has_stop": 1 if seq[-3:] in STOP_CODONS else 0,
        "atg_count": seq.count("ATG"),
        "taa_count": seq.count("TAA"),
        "tag_count": seq.count("TAG"),
        "tga_count": seq.count("TGA"),
    }


def find_orfs(seq, min_length=30):
    seq = str(seq).upper().replace(" ", "").replace("\n", "")
    orfs = []

    for frame in range(3):
        for i in range(frame, len(seq) - 2, 3):
            codon = seq[i:i + 3]

            if codon == START_CODON:
                for j in range(i + 3, len(seq) - 2, 3):
                    stop = seq[j:j + 3]

                    if stop in STOP_CODONS:
                        orf_seq = seq[i:j + 3]

                        if len(orf_seq) >= min_length:
                            orfs.append({
                                "sequence": orf_seq,
                                "start": i + 1,
                                "end": j + 3,
                                "length": len(orf_seq),
                                "frame": frame + 1
                            })
                        break

    return orfs


model = joblib.load("gene_model.pkl")

genome = input("Paste genome sequence:\n").upper()

orfs = find_orfs(genome, min_length=30)

predicted_genes = []

for orf in orfs:
    features = extract_features(orf["sequence"])
    X = pd.DataFrame([features])

    prediction = model.predict(X)[0]
    probability = model.predict_proba(X)[0][1]

    if prediction == 1:
        predicted_genes.append({
            "start": orf["start"],
            "end": orf["end"],
            "length": orf["length"],
            "frame": orf["frame"],
            "confidence": round(probability * 100, 2)
        })

print("\nORFs found:", len(orfs))
print("Total predicted genes:", len(predicted_genes))

for index, gene in enumerate(predicted_genes, start=1):
    print(
        f"Gene {index}: "
        f"Start={gene['start']}, "
        f"End={gene['end']}, "
        f"Length={gene['length']} bp, "
        f"Frame={gene['frame']}, "
        f"Confidence={gene['confidence']}%"
    )