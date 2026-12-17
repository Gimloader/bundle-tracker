import { spawn, execSync } from "node:child_process";
import { writeFile, rm, mkdir } from "node:fs/promises";
import * as acorn from "acorn";
import * as walk from "acorn-walk";
import { generate } from "escodegen";

let [oldCommit, newCommit] = process.argv.slice(2);

// Find the most recent commit starting with "Update javascript data" and the commit right before that
if(!oldCommit && !newCommit) {
    const commits = execSync(`git log --grep="Update javascript data" --pretty=format:"%H"`).toString();
    const commit = commits.split("\n")[0];
    const prevCommit = execSync(`git rev-parse "${commit}^"`).toString().trim();
    
    oldCommit = prevCommit;
    newCommit = commit;
    console.log("No commits specified, diffing between", oldCommit, "and", newCommit);
} else if(!newCommit) {
    const prevCommit = execSync(`git rev-parse "${oldCommit}^"`).toString().trim();
    
    newCommit = oldCommit;
    oldCommit = prevCommit;
    console.log("Only one commit specified, diffing between", oldCommit, "and", newCommit);
}

await rm("tmp", { recursive: true, force: true });
await mkdir("tmp", { recursive: true });

const files = execSync(`git diff --name-only ${oldCommit}:data/js/ ${newCommit}:data/js/`).toString().split("\n").filter(f => f);
const oldPath = await normalizeDir(oldCommit, files);
const newPath = await normalizeDir(newCommit, files);

try {
    console.log("Generating diff...");
    execSync(`git diff --no-index ${oldPath} ${newPath} --output=tmp/changes.diff`);
} catch {}

console.log("Done! Changes written to tmp/changes.diff")

async function normalizeDir(commit: string, files: string[]) {
    console.log("Normalizing javascript for commit", commit);

    const path = `tmp/normalized-${commit.slice(0, 7)}`;
    await mkdir(path);
    
    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (!file) continue;

        if(i > 0) process.stdout.write("\x1b[2K\r");
        process.stdout.write(`Normalizing ${i + 1}/${files.length} (${file})`);

        const code = await getFile(commit, `data/js/${file}`);

        try {
            const normalized = await normalizeCode(code);
            await writeFile(`${path}/${file}`, normalized);
        } catch(err) {
            throw new Error(`Error at ${file}: ${err}`)
        }
    }

    process.stdout.write("\x1b[2K\r");
    return path;
}

async function normalizeCode(code: string) {
    const ast = acorn.parse(code, { ecmaVersion: "latest", sourceType: "module" });
    
    walk.simple(ast, {
        Pattern(node) {
        if(node.type !== "Identifier") return;
            node.name = "a";
        },
        Identifier(node) {
            node.name = "a";
        },
        Program(node) {
            node.body = node.body.filter((n) => n.type !== "ImportDeclaration" && n.type !== "ExportNamedDeclaration");
        },
        ArrayExpression(node) {
            if(node.elements.some(e => !e)) return;
            if(!node.elements.every((e) => e.type === "Literal")) return;
            if(node.elements.every((e) => typeof e.value === "number")) {
                node.elements = [];
            } else if(node.elements.every((e) => typeof e.value === "string" && e.value.startsWith("assets"))) {
                node.elements = [];
            }
        },
        CallExpression(node) {
            if(
                node.callee.type === "MemberExpression" &&
                !node.callee.computed &&
                node.callee.property.type === "Identifier" &&
                (node.callee.property.name === "lazyWithPreload" || node.callee.property.name === "lazy")
            ) {
                node.arguments = [];
            }
        }
    });

    return generate(ast);
}

function getFile(commit: string, file: string): Promise<string> {
    return new Promise<string>((res) => {
        const child = spawn("git", ["show", `${commit}:${file}`]);
        let buffer = "";

        child.stdout.on("data", (data) => {
            buffer += data.toString();
        });

        child.on("close", () => {
            res(buffer);
        });
    });
}
