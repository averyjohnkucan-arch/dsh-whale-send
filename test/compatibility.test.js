import assert from "node:assert/strict";
import test from "node:test";
import {
  evaluatePluginCompatibility,
  getDshRuntimeVersion,
} from "@deepseek-ai/dsh-app-boot";
import brand from "@deepseek-ai/dsh-client-ui-brand-official/package.json" with { type: "json" };
import plugin from "../package.json" with { type: "json" };

test("the stock Harness installer accepts Whale Send on the supported web hosts", () => {
  const host = getDshRuntimeVersion();
  assert.equal(brand.version, host);
  for (const version of new Set(["0.2.2-rc.4", host])) {
    assert.equal(evaluatePluginCompatibility(plugin, {}, version), undefined);
  }
});
