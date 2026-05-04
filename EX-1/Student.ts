import fs from "node:fs";
const filePath: string = ".hello.txt";

(async () => {
  await fs.writeFileSync(filePath, 'Hello, Node.js beginner!');
})();

let content;
(async () => {
  content = await fs.readFileSync(filePath, "utf8");

  console.log("File content:", content);

})();

