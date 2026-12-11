// 배포용 dist/ 폴더로 복사합니다. 원래 빌드 과정이 없는 정적 사이트라 복사만 합니다.
import { cp, rm, mkdir } from "node:fs/promises";

await rm("dist", { recursive: true, force: true });
await mkdir("dist", { recursive: true });
for (const name of ["index.html", "css", "js", "assets"]) {
  await cp(name, "dist/" + name, { recursive: true });
}
console.log("dist/ 폴더에 복사했습니다.");
