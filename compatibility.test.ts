import { describe, expect, it } from "vitest";
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import webFetch from "./index.ts";

describe("Pi 0.84 extension compatibility", () => {
	it("imports and registers its tool with the current public ExtensionAPI", () => {
		const registeredTools: Array<{ name: string }> = [];
		const handlers = new Map<string, unknown>();
		const pi = {
			on(event: string, handler: unknown) {
				handlers.set(event, handler);
			},
			registerTool(tool: { name: string }) {
				registeredTools.push(tool);
			},
		} as unknown as ExtensionAPI;

		webFetch(pi);

		expect(handlers.has("session_start")).toBe(true);
		expect(handlers.has("session_shutdown")).toBe(true);
		expect(registeredTools.map((tool) => tool.name)).toEqual(["web_fetch"]);
	});
});
