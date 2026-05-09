import random
import pandas as pd
import joblib

from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report

STOP_CODONS = ["TAA", "TAG", "TGA"]


def gc_content(seq):
    return ((seq.count("G") + seq.count("C")) / len(seq)) * 100


def generate_gene_orf():
    length = random.choice(range(90, 900, 3))

    middle_len = length - 6

    middle = "".join(
        random.choices(
            "ATGC",
            weights=[25, 30, 20, 25],
            k=middle_len
        )
    )

    stop = random.choice(STOP_CODONS)

    return "ATG" + middle + stop


def generate_non_gene_orf():
    length = random.choice(range(30, 300, 3))

    seq = "".join(random.choices("ATGC", k=length))

    return seq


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


data = []

# Gene ORFs
for _ in range(1000):
    seq = generate_gene_orf()

    features = extract_features(seq)

    # Add small noise
    features["label"] = 1 if random.random() > 0.05 else 0

    data.append(features)


# Non-gene ORFs
for _ in range(1000):
    seq = generate_non_gene_orf()

    features = extract_features(seq)

    # Add small noise
    features["label"] = 0 if random.random() > 0.05 else 1

    data.append(features)


df = pd.DataFrame(data)

X = df.drop("label", axis=1)

y = df["label"]


X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)


model = RandomForestClassifier(
    n_estimators=30,
    max_depth=5,
    min_samples_split=10,
    random_state=42
)

model.fit(X_train, y_train)

predictions = model.predict(X_test)

accuracy = accuracy_score(y_test, predictions)

print("Accuracy:", round(accuracy, 4))

print(classification_report(y_test, predictions))

joblib.dump(model, "gene_model.pkl")

print("Model saved as gene_model.pkl")