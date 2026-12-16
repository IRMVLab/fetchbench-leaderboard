// One fixed DSH window. No desktop hooks, app discovery or model-supplied JS.
import {createRequire} from "node:module";
import {pathToFileURL} from "node:url";
import {createInterface} from "node:readline";

const require = createRequire(new URL("../.venv/track-e-cua/package.json", import.meta.url));
const {connectCua} = await import(pathToFileURL(require.resolve("@deepseek-ai/dsh-cua/bridge")));
const input = createInterface({input: process.stdin, crlfDelay: Infinity})[Symbol.asyncIterator]();

async function read() {
    const {done, value} = await input.next();
    if (done) process.exit(0);
    return JSON.parse(value);
}

async function dispatch({method, params}) {
    if (method === "getCapabilities") {
        return {
            platform: "linux", permissions: {accessibility: false, screenRecording: false},
            appLevelAccessibility: false, systemInput: false, keyboard: [], sessionLocked: false,
            methods: ["getApp", "click", "screenshot"], coordinateSpace: "screenshot-pixels", browser: false,
        };
    }
    if (method === "getApp" && params.selector === "FetchBench") {
        return {appHandle: "fetchbench", name: "FetchBench", running: true};
    }
    if (!["click", "screenshot"].includes(method) ||
        params.appHandle !== "fetchbench" || params.windowId !== "console") {
        throw new Error("Unexpected CUA operation");
    }
    console.log(JSON.stringify({method, params}));
    return read();
}

const app = await connectCua(() => dispatch).getApp("FetchBench");
const win = await app.getWindow("console");
while (true) {
    const {clicks} = await read();
    for (const {x, y} of clicks) {
        if (!(await win.click([x, y])).dispatched) break;
    }
    const image = await win.getScreenshot();
    console.log(JSON.stringify({done: true, digest: image.attachmentId}));
}
