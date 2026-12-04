import { readFileSync } from "node:fs"
import { configHook, loaderHook, methodsHook, modelsHook, usageHook } from "./src/hooks.mjs"
import { checkinHook } from "./src/checkin.mjs"

const manifest = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8"))

export const DDesignAuthPlugin = async () => ({
  config: configHook(),
  auth: { provider: "ddesign", icon: manifest.magpie.icon, maxConcurrency: manifest.magpie.maxConcurrency, methods: methodsHook(), loader: loaderHook(), usage: usageHook(), checkin: checkinHook() },
  provider: { id: "ddesign", models: modelsHook() },
})
