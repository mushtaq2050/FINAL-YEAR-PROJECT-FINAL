export const parseFasta = (fileContent) => {
  const lines = fileContent.split("\n");

  let sequence = "";

  for (let line of lines) {
    if (!line.startsWith(">")) {
      sequence += line.trim();
    }
  }

  return sequence;
};