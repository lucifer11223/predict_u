import fs from "fs";
import path from "path";

export function saveStudentsToFile(students) {
  const filePath = path.join(process.cwd(), "data", "students.js");

  const content = `
export let students = ${JSON.stringify(students, null, 2)};
`;

  fs.writeFileSync(filePath, content, "utf-8");
}
